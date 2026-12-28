import json
import smtplib
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from django.core import mail
from django.test import Client, TestCase, override_settings
from django.urls import reverse

from .models import ContactMessage


class FrontendTests(TestCase):
    def test_index_serves_built_frontend(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            dist = root / "CLIENT" / "dist"
            dist.mkdir(parents=True)
            (dist / "index.html").write_text("<html>Excave</html>", encoding="utf-8")
            with override_settings(BASE_DIR=root):
                response = self.client.get(reverse("index"))
                self.assertEqual(response.status_code, 200)
                self.assertEqual(b"".join(response.streaming_content), b"<html>Excave</html>")


@override_settings(
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
    DEFAULT_FROM_EMAIL="web@example.com",
)
class ContactTests(TestCase):
    @override_settings(CSRF_TRUSTED_ORIGINS=["http://127.0.0.1:5173"])
    def test_valid_submission_requires_csrf_and_saves_message(self):
        client = Client(enforce_csrf_checks=True)
        payload = {"name": "Ana", "email": "ana@example.com", "phone": "+34 600 123 456", "message": "Ola"}
        response = client.post(reverse("contact"), json.dumps(payload), content_type="application/json")
        self.assertEqual(response.status_code, 403)
        token = client.get(reverse("csrf")).json()["csrfToken"]
        response = client.post(
            reverse("contact"), json.dumps(payload), content_type="application/json",
            HTTP_X_CSRFTOKEN=token, HTTP_ORIGIN="http://127.0.0.1:5173",
        )
        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.json()["email_sent"])
        saved = ContactMessage.objects.get()
        self.assertEqual(saved.message, "Ola")
        self.assertEqual(saved.phone, "+34 600 123 456")
        self.assertEqual(len(mail.outbox), 1)
        email = mail.outbox[0]
        self.assertEqual(email.to, ["excaveoficina@gmail.com"])
        self.assertEqual(email.from_email, "web@example.com")
        self.assertEqual(email.reply_to, ["ana@example.com"])
        for value in payload.values():
            self.assertIn(value, email.body)

    @patch("BACKEND.contact.views.EmailMessage.send", side_effect=smtplib.SMTPException("SMTP error"))
    def test_smtp_failure_preserves_message_and_reports_failure(self, send):
        payload = {"name": "Ana", "email": "ana@example.com", "phone": "123", "message": "Ola"}
        with self.assertLogs("BACKEND.contact.views", level="ERROR"):
            response = self.client.post(reverse("contact"), json.dumps(payload), content_type="application/json")
        self.assertEqual(response.status_code, 201)
        self.assertFalse(response.json()["email_sent"])
        self.assertEqual(ContactMessage.objects.get().message, "Ola")
        send.assert_called_once()

    @patch("BACKEND.contact.views.EmailMessage.send", return_value=0)
    def test_unsent_email_is_reported(self, send):
        payload = {"name": "Ana", "email": "ana@example.com", "phone": "123", "message": "Ola"}
        with self.assertLogs("BACKEND.contact.views", level="ERROR"):
            response = self.client.post(reverse("contact"), json.dumps(payload), content_type="application/json")
        self.assertEqual(response.status_code, 201)
        self.assertFalse(response.json()["email_sent"])
        self.assertTrue(ContactMessage.objects.filter(message="Ola").exists())
        send.assert_called_once()

    def test_invalid_submissions_are_not_saved(self):
        for payload in [
            {"name": "", "email": "invalid", "phone": "123", "message": ""},
            {"name": "Ana", "email": "ana@example.com", "phone": "123", "message": "x" * 5001},
            {"name": "Ana", "email": "ana@example.com", "message": "Ola"},
            {"name": "Ana", "email": "ana@example.com", "phone": " ", "message": "Ola"},
            {"name": "Ana", "email": "ana@example.com", "phone": "1" * 31, "message": "Ola"},
            [],
        ]:
            response = self.client.post(reverse("contact"), json.dumps(payload), content_type="application/json")
            self.assertEqual(response.status_code, 400)
        self.assertFalse(ContactMessage.objects.exists())
        self.assertEqual(len(mail.outbox), 0)

    def test_malformed_json_is_rejected(self):
        response = self.client.post(reverse("contact"), "{", content_type="application/json")
        self.assertEqual(response.status_code, 400)
