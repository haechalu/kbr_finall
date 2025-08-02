from django.contrib import admin
from django.urls import path, include

# Impor view kustom kita dan TokenRefreshView
from music_api.views import MyTokenObtainPairView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('music_api.urls')),

    # Gunakan MyTokenObtainPairView kustom kita untuk proses login
    path('api/token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),

    # URL untuk refresh token tetap menggunakan bawaan simplejwt
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]