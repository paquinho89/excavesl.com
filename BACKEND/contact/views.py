import json
import logging
import smtplib

from django.conf import settings
from django.core.mail import EmailMessage
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.http import require_GET, require_POST

from .forms import ContactForm

logger = logging.getLogger(__name__)


@require_GET
def csrf_token(request):
    return JsonResponse({"csrfToken": get_token(request)})


@require_POST
def contact(request):
    if request.content_type != "application/json":
        return JsonResponse({"error": "Agardábase JSON."}, status=415)
    try:
        data = json.loads(request.body)
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({"error": "JSON non válido."}, status=400)
    if not isinstance(data, dict):
        return JsonResponse({"error": "Datos non válidos."}, status=400)
    form = ContactForm(data)
    if not form.is_valid():
        return JsonResponse({"errors": form.errors.get_json_data()}, status=400)
    message = form.save()
    email = EmailMessage(
        subject="Nova mensaxe de contacto - Excave",
        body=(
            f"Nome: {message.name}\n"
            f"Correo electrónico: {message.email}\n"
            f"Teléfono: {message.phone}\n\n"
            f"Mensaxe:\n{message.message}"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=["excaveoficina@gmail.com"],
        reply_to=[message.email],
    )
    try:
        email_sent = email.send() == 1
        if not email_sent:
            logger.error("Non se enviou a notificación da mensaxe de contacto %s", message.pk)
    except (OSError, smtplib.SMTPException, ValueError):
        logger.exception("Non se puido enviar a notificación da mensaxe de contacto %s", message.pk)
        email_sent = False
    return JsonResponse({"ok": True, "email_sent": email_sent}, status=201)
