import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PreferencesForm } from "@/components/PreferencesForm";
import { RecommendationDisplay } from "@/components/RecommendationDisplay";
import { UserProfile } from "@/components/UserProfile";
import {
  recommendationEngine,
  getStoredRecommendations,
  saveRecommendation,
  getUserPreferences,
} from "@/services/recommendationEngine";
import {
  Music,
  User,
  History,
  Settings,
  LogOut,
  Heart,
  PlayCircle,
  TrendingUp,
  Headphones,
  Plus,
  Loader2,
  Calendar,
  Star,
  BarChart3,
} from "lucide-react";

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [isGeneratingRecommendation, setIsGeneratingRecommendation] =
    useState(false);
  const [currentRecommendation, setCurrentRecommendation] = useState(null);
  const [recommendationHistory, setRecommendationHistory] = useState([]);
  const [userPreferences, setUserPreferences] = useState(null);
  const [showPreferencesDialog, setShowPreferencesDialog] = useState(false);

  useEffect(() => {
    if (user) {
      // Load user preferences
      const preferences = getUserPreferences(user.id);
      setUserPreferences(preferences);

      // Load recommendation history
      const history = getStoredRecommendations(user.id);
      setRecommendationHistory(history);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleGenerateRecommendation = async () => {
    if (!user || !userPreferences) {
      setShowPreferencesDialog(true);
      return;
    }

    setIsGeneratingRecommendation(true);
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const recommendation = recommendationEngine.generateRecommendations(
        user.id,
        userPreferences,
        5,
      );

      setCurrentRecommendation(recommendation);
      saveRecommendation(recommendation);

      // Update history
      const updatedHistory = getStoredRecommendations(user.id);
      setRecommendationHistory(updatedHistory);

      setActiveTab("recommendation");
    } catch (error) {
      console.error("Error generating recommendation:", error);
    } finally {
      setIsGeneratingRecommendation(false);
    }
  };

  const handlePreferencesSave = (preferences) => {
    setUserPreferences(preferences);
    setShowPreferencesDialog(false);
  };

  const handleRecommendationFeedback = (recommendationId, feedback) => {
    // Update feedback in history
    const updatedHistory = recommendationHistory.map((rec) =>
      rec.id === recommendationId ? { ...rec, feedback } : rec,
    );
    setRecommendationHistory(updatedHistory);

    // Update current recommendation if it matches
    if (currentRecommendation?.id === recommendationId) {
      setCurrentRecommendation({ ...currentRecommendation, feedback });
    }

    // Save to localStorage
    localStorage.setItem(
      `recommendations_${user?.id}`,
      JSON.stringify(updatedHistory),
    );
  };

  const getStats = () => {
    const totalRecommendations = recommendationHistory.length;
    const likedRecommendations = recommendationHistory.filter(
      (r) => r.feedback === "like",
    ).length;
    const favoriteGenres = userPreferences?.preferredGenres || [];
    const recentActivity = recommendationHistory.slice(0, 5);

    return {
      totalRecommendations,
      likedRecommendations,
      favoriteGenres,
      recentActivity,
      satisfactionRate:
        totalRecommendations > 0
          ? Math.round((likedRecommendations / totalRecommendations) * 100)
          : 0,
    };
  };

  const stats = getStats();

  // if (!user) {
  //   navigate("/login");
  //   return null;
  // }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-music-gradient rounded-lg flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold music-text-gradient">
                Sistem Rekomendasi Musik
              </h1>
              <p className="text-sm text-muted-foreground">
                Selamat datang, {user.username}!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="recommendation">Rekomendasi</TabsTrigger>
            <TabsTrigger value="history">Riwayat</TabsTrigger>
            <TabsTrigger value="profile">Profil</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Stats Cards */}
              <Card className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Total Rekomendasi
                      </p>
                      <p className="text-2xl font-bold">
                        {stats.totalRecommendations}
                      </p>
                    </div>
                    <History className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Tingkat Kepuasan
                      </p>
                      <p className="text-2xl font-bold">
                        {stats.satisfactionRate}%
                      </p>
                    </div>
                    <Star className="w-8 h-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Disukai
                      </p>
                      <p className="text-2xl font-bold">
                        {stats.likedRecommendations}
                      </p>
                    </div>
                    <Heart className="w-8 h-8 text-pink-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Genre Favorit
                      </p>
                      <p className="text-2xl font-bold">
                        {stats.favoriteGenres.length}
                      </p>
                    </div>
                    <Music className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-effect border-white/20 music-gradient text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PlayCircle className="w-6 h-6" />
                    Dapatkan Rekomendasi Baru
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Temukan musik yang sesuai dengan selera Anda
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={handleGenerateRecommendation}
                    disabled={isGeneratingRecommendation}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    {isGeneratingRecommendation ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Membuat Rekomendasi...
                      </>
                    ) : (
                      <>
                        <Headphones className="w-4 h-4 mr-2" />
                        Mulai Rekomendasi
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-6 h-6 text-primary" />
                    Preferensi Musik
                  </CardTitle>
                  <CardDescription>
                    {userPreferences
                      ? "Kelola preferensi musik Anda"
                      : "Atur preferensi untuk rekomendasi yang lebih baik"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog
                    open={showPreferencesDialog}
                    onOpenChange={setShowPreferencesDialog}
                  >
                    <DialogTrigger asChild>
                      <Button className="w-full" variant="outline">
                        <Settings className="w-4 h-4 mr-2" />
                        {userPreferences
                          ? "Edit Preferensi"
                          : "Atur Preferensi"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Preferensi Musik</DialogTitle>
                        <DialogDescription>
                          Atur preferensi musik Anda untuk mendapatkan
                          rekomendasi yang lebih akurat
                        </DialogDescription>
                      </DialogHeader>
                      <PreferencesForm
                        onSave={handlePreferencesSave}
                        onCancel={() => setShowPreferencesDialog(false)}
                      />
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            {stats.recentActivity.length > 0 && (
              <Card className="glass-effect border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    Aktivitas Terbaru
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats.recentActivity.map((rec) => (
                      <div
                        key={rec.id}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                      >
                        <div>
                          <p className="font-medium">
                            Rekomendasi {rec.songs.length} lagu
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(rec.timestamp).toLocaleDateString(
                              "id-ID",
                            )}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setCurrentRecommendation(rec);
                            setActiveTab("recommendation");
                          }}
                        >
                          Lihat
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Recommendation Tab */}
          <TabsContent value="recommendation" className="space-y-6">
            {currentRecommendation ? (
              <RecommendationDisplay
                recommendation={currentRecommendation}
                onFeedback={handleRecommendationFeedback}
              />
            ) : (
              <Card className="glass-effect border-white/20">
                <CardContent className="pt-8 pb-8 text-center space-y-4">
                  <div className="text-6xl">🎵</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Belum Ada Rekomendasi
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Klik tombol di bawah untuk mendapatkan rekomendasi musik
                      yang dipersonalisasi
                    </p>
                    <Button
                      onClick={handleGenerateRecommendation}
                      disabled={isGeneratingRecommendation}
                      className="music-gradient hover:opacity-90 text-white"
                    >
                      {isGeneratingRecommendation ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Membuat Rekomendasi...
                        </>
                      ) : (
                        <>
                          <PlayCircle className="w-4 h-4 mr-2" />
                          Dapatkan Rekomendasi
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            {recommendationHistory.length > 0 ? (
              <div className="space-y-4">
                {recommendationHistory.map((rec) => (
                  <Card
                    key={rec.id}
                    className="glass-effect border-white/20 hover:shadow-music transition-all duration-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">
                              Rekomendasi {rec.songs.length} Lagu
                            </h3>
                            {rec.feedback && (
                              <span
                                className={`text-sm px-2 py-1 rounded-full ${
                                  rec.feedback === "like"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                }`}
                              >
                                {rec.feedback === "like"
                                  ? "Disukai"
                                  : "Tidak Disukai"}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {new Date(rec.timestamp).toLocaleDateString(
                              "id-ID",
                              {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </p>
                          <div className="flex gap-2">
                            {rec.preferences.preferredGenres
                              .slice(0, 3)
                              .map((genre) => (
                                <span
                                  key={genre}
                                  className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                                >
                                  {genre}
                                </span>
                              ))}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setCurrentRecommendation(rec);
                            setActiveTab("recommendation");
                          }}
                        >
                          Lihat Detail
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="glass-effect border-white/20">
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="text-6xl mb-4">📋</div>
                  <h3 className="text-xl font-semibold mb-2">
                    Belum Ada Riwayat
                  </h3>
                  <p className="text-muted-foreground">
                    Riwayat rekomendasi Anda akan muncul di sini
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <UserProfile stats={stats} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default UserDashboard;
