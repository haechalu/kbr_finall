from rest_framework import viewsets, views, response, status
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from .models import Song, UserProfile, UserPreference
from .serializers import (
    SongSerializer,
    UserPreferenceSerializer,
    MyTokenObtainPairSerializer # Impor serializer kustom kita
)

# View untuk login yang menggunakan serializer kustom
class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

# ViewSet untuk mengelola lagu (CRUD)
class SongViewSet(viewsets.ModelViewSet):
    queryset = Song.objects.all()
    serializer_class = SongSerializer

# View untuk mengelola preferensi pengguna yang sedang login
class UserPreferenceView(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user_profile, _ = UserProfile.objects.get_or_create(user=request.user)
        preferences, _ = UserPreference.objects.get_or_create(user_profile=user_profile)
        serializer = UserPreferenceSerializer(preferences)
        return response.Response(serializer.data)

    def put(self, request):
        user_profile, _ = UserProfile.objects.get_or_create(user=request.user)
        preferences, _ = UserPreference.objects.get_or_create(user_profile=user_profile)
        serializer = UserPreferenceSerializer(preferences, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return response.Response(serializer.data)
        return response.Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)