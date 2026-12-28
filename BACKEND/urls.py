from django.conf import settings
from django.contrib import admin
from django.http import FileResponse
from django.urls import path

from BACKEND.contact import views


def index(request):
    return FileResponse(open(settings.BASE_DIR / "CLIENT" / "dist" / "index.html", "rb"))


urlpatterns = [
    path("", index, name="index"),
    path("admin/", admin.site.urls),
    path("api/csrf/", views.csrf_token, name="csrf"),
    path("api/contact/", views.contact, name="contact"),
]
