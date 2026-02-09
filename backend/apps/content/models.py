from django.conf import settings
from django.db import models

class SocialAccount(models.Model):
    PLATFORM_CHOICES = [('instagram', 'Instagram'), ('telegram', 'Telegram'), ('vk', 'VKontakte')]
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='social_accounts')
    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES)
    account_name = models.CharField(max_length=255)
    api_token = models.CharField(max_length=512, blank=True, default='')
    is_connected = models.BooleanField(default=False)

class Post(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Черновик'),
        ('review', 'На проверке'),
        ('approved', 'Одобрено директором'),
        ('published', 'Опубликовано'),
    ]
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='posts')
    reviewer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='reviews')
    social_account = models.ForeignKey(SocialAccount, on_delete=models.PROTECT, related_name='posts')
    title = models.CharField(max_length=255)
    content = models.TextField()
    scheduled_at = models.DateTimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    created_at = models.DateTimeField(auto_now_add=True)

class PostMedia(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='media_files')
    file = models.FileField(upload_to='post_media/')
    uploaded_at = models.DateTimeField(auto_now_add=True)
