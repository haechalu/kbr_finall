# di dalam backend/music_api/models.py
from django.contrib.auth.models import User 
from django.db import models

class Song(models.Model):
    title = models.CharField(max_length=255)
    artist = models.CharField(max_length=255)
    genre = models.CharField(max_length=100)
    mood = models.CharField(max_length=100)
    tempo = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.title} by {self.artist}"
    
class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    # Anda bisa menambahkan field lain di sini, misal foto profil, dll.

    def __str__(self):
        return self.user.username

class UserPreference(models.Model):
    user_profile = models.OneToOneField(UserProfile, on_delete=models.CASCADE)
    preferred_genres = models.JSONField(default=list) # Menyimpan genre sebagai list, misal ["Pop", "Rock"]
    preferred_moods = models.JSONField(default=list)  # Menyimpan mood sebagai list, misal ["Happy", "Energetic"]

    def __str__(self):
        return f"Preferences for {self.user_profile.user.username}"
