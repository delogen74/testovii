import random
import requests
from django.conf import settings
from django.contrib.auth import authenticate, login, get_user_model
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import EmailVerificationCode
from .serializers import RegisterSerializer, VerifyCodeSerializer, LoginSerializer, YandexAuthSerializer, UserSerializer

User = get_user_model()

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    user, created = User.objects.get_or_create(email=data['email'], defaults={'username': data['username']})
    if created:
        user.set_password(data['password'])
        user.save()
    code = f"{random.randint(0, 999999):06d}"
    EmailVerificationCode.objects.create(email=data['email'], code=code)
    send_mail('Код подтверждения', f'Ваш код: {code}', settings.DEFAULT_FROM_EMAIL, [data['email']])
    return Response({'detail': 'Код отправлен на e-mail'}, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_email(request):
    serializer = VerifyCodeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    verification = EmailVerificationCode.objects.filter(email=data['email'], code=data['code'], is_used=False).first()
    if not verification:
        return Response({'detail': 'Неверный код'}, status=400)
    verification.is_used = True
    verification.save()
    user = User.objects.get(email=data['email'])
    user.is_email_verified = True
    user.save()
    return Response({'detail': 'E-mail подтвержден'})

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = authenticate(request, email=serializer.validated_data['email'], password=serializer.validated_data['password'])
    if not user:
        return Response({'detail': 'Неверные данные'}, status=400)
    if not user.is_email_verified:
        return Response({'detail': 'Подтвердите e-mail'}, status=400)
    login(request, user)
    return Response({'user': UserSerializer(user).data})

@api_view(['POST'])
@permission_classes([AllowAny])
def yandex_login(request):
    serializer = YandexAuthSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    if not settings.YANDEX_CLIENT_ID or not settings.YANDEX_CLIENT_SECRET:
        return Response({'detail': 'Яндекс OAuth не настроен'}, status=400)

    token_resp = requests.post('https://oauth.yandex.ru/token', data={
        'grant_type': 'authorization_code',
        'code': serializer.validated_data['code'],
        'client_id': settings.YANDEX_CLIENT_ID,
        'client_secret': settings.YANDEX_CLIENT_SECRET,
    }, timeout=10)
    if token_resp.status_code != 200:
        return Response({'detail': 'Ошибка получения токена Яндекс'}, status=400)
    access_token = token_resp.json().get('access_token')

    userinfo_resp = requests.get('https://login.yandex.ru/info', headers={'Authorization': f'OAuth {access_token}'}, timeout=10)
    if userinfo_resp.status_code != 200:
        return Response({'detail': 'Ошибка получения профиля Яндекс'}, status=400)
    info = userinfo_resp.json()
    email = info.get('default_email')
    yandex_id = info.get('id')
    if not email:
        return Response({'detail': 'Яндекс не вернул e-mail'}, status=400)

    user, _ = User.objects.get_or_create(email=email, defaults={'username': info.get('login', email.split('@')[0]), 'is_email_verified': True})
    user.yandex_id = yandex_id or user.yandex_id
    user.is_email_verified = True
    user.save()
    login(request, user)
    return Response({'user': UserSerializer(user).data})

@api_view(['GET'])
def me(request):
    return Response({'user': UserSerializer(request.user).data})
