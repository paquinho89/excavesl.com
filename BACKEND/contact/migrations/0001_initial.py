from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name="ContactMessage",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120, verbose_name="nome")),
                ("email", models.EmailField(max_length=254, verbose_name="correo electrónico")),
                ("message", models.TextField(max_length=5000, verbose_name="mensaxe")),
                ("created_at", models.DateTimeField(auto_now_add=True, verbose_name="data de envío")),
            ],
            options={
                "verbose_name": "mensaxe de contacto",
                "verbose_name_plural": "mensaxes de contacto",
                "ordering": ["-created_at"],
            },
        ),
    ]
