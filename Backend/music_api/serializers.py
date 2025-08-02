from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import Song, UserPreference

# Serializer kustom untuk menyisipkan 'role' dan 'username' ke dalam token JWT
class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Tambahkan klaim kustom (custom claims)
        token['username'] = user.username
        if user.is_staff or user.is_superuser:
            token['role'] = 'admin'
        else:
            token['role'] = 'user'

        return token

# Serializer untuk model Song
class SongSerializer(serializers.ModelSerializer):
    class Meta:
        model = Song
        fields = ['id', 'title', 'artist', 'genre', 'mood', 'tempo']

# Serializer untuk model UserPreference
class UserPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreference
        fields = ['preferred_genres', 'preferred_moods']