from django.contrib import admin
from .models import SocialAccount, Post, PostMedia

admin.site.register(SocialAccount)
admin.site.register(Post)
admin.site.register(PostMedia)
