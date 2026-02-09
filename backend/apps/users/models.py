from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    email = models.EmailField(unique=True)
    is_email_verified = models.BooleanField(default=False)
    yandex_id = models.CharField(max_length=255, blank=True, default='')
    role = models.CharField(max_length=20, choices=[('manager', 'Менеджер'), ('admin', 'Директор')], default='manager')

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

class EmailVerificationCode(models.Model):
    email = models.EmailField(db_index=True)
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    is_used = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
