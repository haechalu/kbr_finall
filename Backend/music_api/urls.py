# di dalam backend/music_api/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SongViewSet
from .views import SongViewSet, UserPreferenceView 

router = DefaultRouter()
router.register(r'songs', SongViewSet)

urlpatterns = [
    path('', include(router.urls)),
    # Tambahkan URL ini untuk mengelola preferensi
    path('preferences/', UserPreferenceView.as_view(), name='user-preferences'),
]