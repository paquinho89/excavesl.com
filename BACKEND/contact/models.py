from django.db import models


class ContactMessage(models.Model):
    name = models.CharField("nome", max_length=120)
    email = models.EmailField("correo electrónico")
    phone = models.CharField("teléfono", max_length=30)
    message = models.TextField("mensaxe", max_length=5000)
    created_at = models.DateTimeField("data de envío", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "mensaxe de contacto"
        verbose_name_plural = "mensaxes de contacto"

    def __str__(self):
        return f"{self.name} — {self.created_at:%d/%m/%Y %H:%M}"
