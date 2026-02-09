from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import SocialAccount, Post
from .serializers import SocialAccountSerializer, PostSerializer, PostCreateSerializer

class SocialAccountViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = SocialAccountSerializer

    def get_queryset(self):
        return SocialAccount.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class PostViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Post.objects.filter(author=self.request.user).select_related('social_account', 'reviewer').prefetch_related('media_files')

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return PostCreateSerializer
        return PostSerializer

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(detail=True, methods=['post'])
    def send_to_review(self, request, pk=None):
        post = self.get_object()
        post.status = 'review'
        post.save()
        return Response({'detail': 'Пост отправлен на проверку'})

    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        post = self.get_object()
        if request.user.role != 'admin':
            return Response({'detail': 'Только директор может одобрять'}, status=403)
        post.status = 'approved'
        post.reviewer = request.user
        post.save()
        return Response({'detail': 'Пост одобрен директором'})

    @action(detail=True, methods=['post'])
    def publish(self, request, pk=None):
        post = self.get_object()
        if post.status != 'approved':
            return Response({'detail': 'Сначала требуется одобрение'}, status=400)
        post.status = 'published'
        post.save()
        return Response({'detail': 'Пост опубликован через API (симуляция)'})
