from rest_framework.routers import DefaultRouter
from .views import SocialAccountViewSet, PostViewSet

router = DefaultRouter()
router.register('accounts', SocialAccountViewSet, basename='accounts')
router.register('posts', PostViewSet, basename='posts')

urlpatterns = router.urls
