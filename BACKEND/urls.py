from django.contrib import admin
from django.urls import path

from BACKEND.contact import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/csrf/", views.csrf_token, name="csrf"),
    path("api/contact/", views.contact, name="contact"),
]
