from django.urls import path
from .views import register, verify_email, login_view, yandex_login, me

urlpatterns = [
    path('register/', register),
    path('verify-email/', verify_email),
    path('login/', login_view),
    path('yandex-login/', yandex_login),
    path('me/', me),
]
