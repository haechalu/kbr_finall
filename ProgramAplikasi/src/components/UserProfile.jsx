import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";
import { PreferencesForm } from "@/components/PreferencesForm";
import { getUserPreferences } from "@/services/recommendationEngine";
import {
  User,
  Edit3,
  Camera,
  Music,
  Calendar,
  MapPin,
  Globe,
  Heart,
  Star,
  Trophy,
  TrendingUp,
  Headphones,
  Clock,
  Activity,
  Target,
  Settings,
  Share,
  BarChart3,
  Sparkles,
  Award,
  PlayCircle,
  Download,
  Volume2,
} from "lucide-react";

export const UserProfile = ({ stats }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [userPreferences, setUserPreferences] = useState(null);
  const [profileData, setProfileData] = useState({
    displayName: user.username,
    bio: "",
    location: "",
    website: "",
    joinDate: new Date().toLocaleDateString("id-ID"),
    avatar: "",
    favoriteArtist: "",
    musicGoal: "",
  });

  useEffect(() => {
    const preferences = getUserPreferences(user.username);
    setUserPreferences(preferences);

    // Load profile data from localStorage
    const savedProfile = localStorage.getItem(`profile_${user.username}`);
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfileData({ ...profileData, ...parsed });
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    }
  }, [user.username]);

  const saveProfile = () => {
    localStorage.setItem(
      `profile_${user.username}`,
      JSON.stringify(profileData),
    );
    setIsEditing(false);
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getMusicLevel = () => {
    const total = stats.totalRecommendations;
    if (total >= 100)
      return { level: "Expert", color: "text-purple-600", progress: 100 };
    if (total >= 50)
      return {
        level: "Advanced",
        color: "text-blue-600",
        progress: (total / 100) * 100,
      };
    if (total >= 20)
      return {
        level: "Intermediate",
        color: "text-green-600",
        progress: (total / 50) * 100,
      };
    if (total >= 5)
      return {
        level: "Beginner",
        color: "text-yellow-600",
        progress: (total / 20) * 100,
      };
    return {
      level: "Newbie",
      color: "text-gray-600",
      progress: (total / 5) * 100,
    };
  };

  const musicLevel = getMusicLevel();

  const getAchievements = () => {
    const achievements = [];

    if (stats.totalRecommendations >= 10) {
      achievements.push({
        icon: Music,
        title: "Music Explorer",
        description: "Dapatkan 10+ rekomendasi",
        color: "text-blue-500",
      });
    }

    if (stats.satisfactionRate >= 80) {
      achievements.push({
        icon: Star,
        title: "Quality Listener",
        description: "Tingkat kepuasan 80%+",
        color: "text-yellow-500",
      });
    }

    if (stats.favoriteGenres.length >= 3) {
      achievements.push({
        icon: Target,
        title: "Genre Collector",
        description: "Suka 3+ genre musik",
        color: "text-green-500",
      });
    }

    if (stats.totalRecommendations >= 50) {
      achievements.push({
        icon: Trophy,
        title: "Music Enthusiast",
        description: "50+ rekomendasi musik",
        color: "text-purple-500",
      });
    }

    return achievements;
  };

  const achievements = getAchievements();

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="glass-effect border-white/20 overflow-hidden relative group">
        <div className="h-36 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-50" />
          <div className="absolute -top-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
        </div>
        <CardContent className="relative pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 relative z-10">
            <div className="relative group">
              <div className="relative">
                <Avatar className="w-28 h-28 border-4 border-background shadow-2xl ring-4 ring-white/20 transition-all duration-300 group-hover:ring-white/40 group-hover:shadow-3xl">
                  <AvatarImage
                    src={profileData.avatar}
                    className="object-cover"
                  />
                  <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
                    {getInitials(profileData.displayName)}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                className="absolute -bottom-1 -right-1 rounded-full w-9 h-9 p-0 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
                onClick={() => setIsEditing(true)}
              >
                <Edit3 className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">
                  {profileData.displayName}
                </h1>
                <Badge
                  className={`${musicLevel.color} bg-transparent border-current`}
                >
                  {musicLevel.level}
                </Badge>
              </div>

              {profileData.bio && (
                <p className="text-muted-foreground">{profileData.bio}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {profileData.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {profileData.location}
                  </span>
                )}
                {profileData.website && (
                  <span className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    {profileData.website}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Bergabung {profileData.joinDate}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Dialog open={isEditing} onOpenChange={setIsEditing}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profil
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Edit Profil</DialogTitle>
                    <DialogDescription>
                      Ubah informasi profil Anda
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="displayName">Nama Tampilan</Label>
                      <Input
                        id="displayName"
                        value={profileData.displayName}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            displayName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        placeholder="Ceritakan tentang selera musik Anda..."
                        value={profileData.bio}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            bio: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Lokasi</Label>
                      <Input
                        id="location"
                        placeholder="Jakarta, Indonesia"
                        value={profileData.location}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            location: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        placeholder="https://..."
                        value={profileData.website}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            website: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="favoriteArtist">Artis Favorit</Label>
                      <Input
                        id="favoriteArtist"
                        placeholder="Nama artis favorit Anda"
                        value={profileData.favoriteArtist}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            favoriteArtist: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                      >
                        Batal
                      </Button>
                      <Button onClick={saveProfile}>Simpan</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats & Level Progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-effect border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-xl group">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold">Music Level</span>
              </div>
              <Badge
                variant="outline"
                className={`${musicLevel.color} border-current font-medium`}
              >
                {musicLevel.level}
              </Badge>
            </div>
            <Progress value={musicLevel.progress} className="mb-3 h-2" />
            <p className="text-sm text-muted-foreground">
              {stats.totalRecommendations} rekomendasi didengarkan
            </p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-xl group">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">Satisfaction</span>
            </div>
            <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              {stats.satisfactionRate}%
            </div>
            <p className="text-sm text-muted-foreground">Rating rata-rata</p>
          </CardContent>
        </Card>

        <Card className="glass-effect border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-xl group">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Music className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">Genres</span>
            </div>
            <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {stats.favoriteGenres.length}
            </div>
            <p className="text-sm text-muted-foreground">Genre favorit</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Profile Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Pencapaian</TabsTrigger>
          <TabsTrigger value="preferences">Preferensi</TabsTrigger>
          <TabsTrigger value="activity">Aktivitas</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick Stats */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Statistik Cepat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {stats.totalRecommendations}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Rekomendasi
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {stats.likedRecommendations}
                    </div>
                    <div className="text-sm text-muted-foreground">Disukai</div>
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">This Week</span>
                    <span className="text-sm font-medium">
                      +{Math.floor(Math.random() * 10) + 2}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">This Month</span>
                    <span className="text-sm font-medium">
                      +{Math.floor(Math.random() * 30) + 10}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Favorite Genres */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-500" />
                  Genre Favorit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stats.favoriteGenres.slice(0, 5).map((genre, index) => (
                    <div
                      key={genre}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-music-gradient rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {index + 1}
                        </div>
                        <span className="font-medium">{genre}</span>
                      </div>
                      <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all duration-500"
                          style={{ width: `${Math.random() * 80 + 20}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-green-500" />
                Aktivitas Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentActivity.slice(0, 5).map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-background/50 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-music-gradient rounded-full flex items-center justify-center">
                      <PlayCircle className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.date}
                      </p>
                    </div>
                    <Badge variant="secondary">{activity.type}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Pencapaian Musik
              </CardTitle>
              <CardDescription>
                Unlock pencapaian dengan menggunakan sistem rekomendasi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-gradient-to-r from-background/80 to-background/40 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-lg group"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${achievement.color} bg-gradient-to-br from-current/20 to-current/5 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <achievement.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg">
                        {achievement.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {achievement.description}
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full p-2 shadow-lg">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>
                ))}

                {/* Locked Achievements */}
                <div className="flex items-center gap-4 p-4 bg-background/20 rounded-xl border border-dashed border-muted/50 opacity-60 hover:opacity-80 transition-opacity">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-muted/50">
                    <Volume2 className="w-7 h-7 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lg text-muted-foreground">
                      Super Listener
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Dapatkan 100+ rekomendasi
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                    <span className="text-lg">🔒</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          {userPreferences && (
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  Preferensi Musik
                </CardTitle>
                <CardDescription>
                  Kelola preferensi musik untuk rekomendasi yang lebih baik
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm font-medium mb-3">Genre Favorit</p>
                  <div className="flex flex-wrap gap-2">
                    {userPreferences.preferredGenres.map((genre) => (
                      <Badge
                        key={genre}
                        variant="secondary"
                        className="px-3 py-1"
                      >
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-3">Mood Favorit</p>
                  <div className="flex flex-wrap gap-2">
                    {userPreferences.preferredMoods.map((mood) => (
                      <Badge key={mood} variant="outline" className="px-3 py-1">
                        {mood}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-3">Tempo Favorit</p>
                  <div className="flex flex-wrap gap-2">
                    {userPreferences.preferredTempo.map((tempo) => (
                      <Badge
                        key={tempo}
                        className="px-3 py-1 bg-accent text-accent-foreground"
                      >
                        {tempo === "Slow"
                          ? "Lambat"
                          : tempo === "Medium"
                            ? "Sedang"
                            : "Cepat"}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Update Preferensi</p>
                    <p className="text-sm text-muted-foreground">
                      Perbarui preferensi untuk rekomendasi yang lebih akurat
                    </p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Update Preferensi Musik</DialogTitle>
                        <DialogDescription>
                          Ubah preferensi musik Anda untuk mendapatkan
                          rekomendasi yang lebih baik
                        </DialogDescription>
                      </DialogHeader>
                      <PreferencesForm />
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                Timeline Aktivitas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentActivity.map((activity, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-music-gradient rounded-full flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      {index < stats.recentActivity.length - 1 && (
                        <div className="w-px h-12 bg-border mt-2" />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium">{activity.action}</p>
                        <span className="text-sm text-muted-foreground">
                          {activity.date}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {activity.details || "Detail aktivitas musik"}
                      </p>
                      <Badge variant="secondary" className="text-xs">
                        {activity.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
