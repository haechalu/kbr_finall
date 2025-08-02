# di dalam backend/music_api/admin.py

from django.contrib import admin
from .models import Song # Impor model Song

# Daftarkan model Anda di sini
admin.site.register(Song)