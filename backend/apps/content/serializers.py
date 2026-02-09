from rest_framework import serializers
from .models import SocialAccount, Post, PostMedia

class SocialAccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialAccount
        fields = ['id', 'platform', 'account_name', 'is_connected']

class PostMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = PostMedia
        fields = ['id', 'file', 'uploaded_at']

class PostSerializer(serializers.ModelSerializer):
    media_files = PostMediaSerializer(many=True, read_only=True)

    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'scheduled_at', 'status', 'social_account', 'reviewer', 'media_files', 'created_at']

class PostCreateSerializer(serializers.ModelSerializer):
    media = serializers.ListField(child=serializers.FileField(), required=False)

    class Meta:
        model = Post
        fields = ['title', 'content', 'scheduled_at', 'social_account', 'media']

    def validate_media(self, files):
        if len(files) > 10:
            raise serializers.ValidationError('Можно загрузить не более 10 медиафайлов.')
        return files

    def create(self, validated_data):
        media_files = validated_data.pop('media', [])
        post = Post.objects.create(**validated_data)
        for file_obj in media_files:
            PostMedia.objects.create(post=post, file=file_obj)
        return post
