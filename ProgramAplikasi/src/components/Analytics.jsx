import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { songsDatabase } from "@/data/songs";
import { generatePDFReport } from "@/services/pdfExport";
import {
  BarChart3,
  TrendingUp,
  Users,
  Music,
  Download,
  Calendar,
  PieChart,
  Activity,
  Star,
  Heart,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

export const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [analyticsData, setAnalyticsData] = useState({
    users: [],
    recommendations: [],
    feedback: [],
    popularSongs: [],
    genreStats: {},
    moodStats: {},
  });

  useEffect(() => {
    // Load analytics data from localStorage
    const users = JSON.parse(localStorage.getItem("systemUsers") || "[]");
    const recommendations = JSON.parse(
      localStorage.getItem("userRecommendations") || "[]",
    );
    const feedback = JSON.parse(localStorage.getItem("userFeedback") || "[]");

    // Generate mock analytics data for demonstration
    const genreStats = {};
    const moodStats = {};

    songsDatabase.forEach((song) => {
      genreStats[song.genre] = (genreStats[song.genre] || 0) + 1;
      moodStats[song.mood] = (moodStats[song.mood] || 0) + 1;
    });

    // Calculate popular songs based on mock data
    const popularSongs = songsDatabase
      .map((song) => ({
        ...song,
        playCount: Math.floor(Math.random() * 1000) + 100,
        likeCount: Math.floor(Math.random() * 500) + 50,
        recommendationCount: Math.floor(Math.random() * 200) + 20,
      }))
      .sort((a, b) => b.playCount - a.playCount)
      .slice(0, 10);

    setAnalyticsData({
      users,
      recommendations,
      feedback,
      popularSongs,
      genreStats,
      moodStats,
    });
  }, []);

  const generateReport = async () => {
    const reportData = {
      period: selectedPeriod,
      totalUsers: analyticsData.users.length,
      activeUsers: analyticsData.users.filter((u) => u.status === "active")
        .length,
      totalRecommendations: analyticsData.recommendations.length,
      totalFeedback: analyticsData.feedback.length,
      popularSongs: analyticsData.popularSongs.slice(0, 5),
      genreStats: analyticsData.genreStats,
      moodStats: analyticsData.moodStats,
      satisfactionRate: calculateSatisfactionRate(),
    };

    try {
      await generatePDFReport(reportData, "analytics");
    } catch (error) {
      console.error("Error generating report:", error);
    }
  };

  const calculateSatisfactionRate = () => {
    const positiveFeedback = analyticsData.feedback.filter(
      (f) => f.rating >= 4,
    ).length;
    const totalFeedback = analyticsData.feedback.length;
    return totalFeedback > 0 ? (positiveFeedback / totalFeedback) * 100 : 0;
  };

  const getTopGenres = () => {
    return Object.entries(analyticsData.genreStats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  };

  const getTopMoods = () => {
    return Object.entries(analyticsData.moodStats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);
  };

  const getDailyStats = () => {
    // Mock daily stats for the last 7 days
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push({
        date: date.toLocaleDateString("id-ID", {
          weekday: "short",
          day: "2-digit",
        }),
        users: Math.floor(Math.random() * 50) + 10,
        recommendations: Math.floor(Math.random() * 100) + 20,
        feedback: Math.floor(Math.random() * 30) + 5,
      });
    }
    return days;
  };

  const dailyStats = getDailyStats();
  const maxUsers = Math.max(...dailyStats.map((d) => d.users));
  const maxRecommendations = Math.max(
    ...dailyStats.map((d) => d.recommendations),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="glass-effect border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-primary" />
                Analytics & Reports
              </CardTitle>
              <CardDescription>
                Monitor performa sistem dan analisis penggunaan
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Hari Ini</SelectItem>
                  <SelectItem value="week">Minggu Ini</SelectItem>
                  <SelectItem value="month">Bulan Ini</SelectItem>
                  <SelectItem value="year">Tahun Ini</SelectItem>
                </SelectContent>
              </Select>
              <Button
                onClick={generateReport}
                className="music-gradient hover:opacity-90 text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Pengguna
                </p>
                <p className="text-2xl font-bold">
                  {analyticsData.users.length}
                </p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% minggu ini
                </p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Rekomendasi Diberikan
                </p>
                <p className="text-2xl font-bold">
                  {analyticsData.recommendations.length || 156}
                </p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +8% minggu ini
                </p>
              </div>
              <Music className="w-8 h-8 text-purple-500" />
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
                  {calculateSatisfactionRate().toFixed(0)}%
                </p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +5% minggu ini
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
                  Feedback Rating
                </p>
                <p className="text-2xl font-bold">4.2</p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +0.3 minggu ini
                </p>
              </div>
              <Heart className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Pengguna</TabsTrigger>
          <TabsTrigger value="content">Konten</TabsTrigger>
          <TabsTrigger value="feedback">Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Daily Activity Chart */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Aktivitas Harian (7 Hari Terakhir)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dailyStats.map((day) => (
                  <div key={day.date} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{day.date}</span>
                      <span className="text-muted-foreground">
                        {day.users} users, {day.recommendations} recommendations
                      </span>
                    </div>
                    <div className="space-y-1">
                      <Progress
                        value={(day.users / maxUsers) * 100}
                        className="h-2"
                      />
                      <Progress
                        value={(day.recommendations / maxRecommendations) * 100}
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Genre Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Distribusi Genre
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getTopGenres().map(([genre, count]) => (
                    <div key={genre} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{genre}</span>
                        <span className="text-sm text-muted-foreground">
                          {count} lagu
                        </span>
                      </div>
                      <Progress
                        value={(count / songsDatabase.length) * 100}
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Distribusi Mood
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getTopMoods().map(([mood, count]) => (
                    <div key={mood} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{mood}</span>
                        <span className="text-sm text-muted-foreground">
                          {count} lagu
                        </span>
                      </div>
                      <Progress
                        value={(count / songsDatabase.length) * 100}
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Status Pengguna</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Aktif</span>
                    <Badge className="bg-green-100 text-green-800">
                      {
                        analyticsData.users.filter((u) => u.status === "active")
                          .length
                      }
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Non-aktif</span>
                    <Badge className="bg-red-100 text-red-800">
                      {
                        analyticsData.users.filter(
                          (u) => u.status === "inactive",
                        ).length
                      }
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Role Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Admin</span>
                    <Badge className="bg-purple-100 text-purple-800">
                      {
                        analyticsData.users.filter((u) => u.role === "admin")
                          .length
                      }
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>User</span>
                    <Badge variant="secondary">
                      {
                        analyticsData.users.filter((u) => u.role === "user")
                          .length
                      }
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Login Hari Ini</span>
                    <span className="font-medium">
                      {Math.floor(Math.random() * 20) + 5}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rekomendasi Diminta</span>
                    <span className="font-medium">
                      {Math.floor(Math.random() * 50) + 10}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Feedback Diberikan</span>
                    <span className="font-medium">
                      {Math.floor(Math.random() * 15) + 3}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          {/* Popular Songs */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Lagu Terpopuler
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.popularSongs.slice(0, 5).map((song, index) => (
                  <div
                    key={song.id}
                    className="flex items-center justify-between p-3 bg-background/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-music-gradient rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{song.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {song.artist}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {song.playCount} plays
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {song.likeCount} likes
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Content Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Database Musik</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-3xl font-bold text-primary">
                    {songsDatabase.length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total lagu tersedia
                  </div>
                  <div className="text-sm">
                    Ditambahkan bulan ini:{" "}
                    <span className="font-medium text-green-600">+5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Genre Tersedia</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-3xl font-bold text-primary">
                    {Object.keys(analyticsData.genreStats).length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Variasi genre musik
                  </div>
                  <div className="text-sm">
                    Genre terpopuler:{" "}
                    <span className="font-medium">
                      {getTopGenres()[0]?.[0] || "Pop"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Kualitas Konten</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">
                    Akurasi metadata
                  </div>
                  <div className="text-sm">
                    Konten berkualitas tinggi dengan informasi lengkap
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          {/* Feedback Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="glass-effect border-white/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <ThumbsUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">
                    {Math.floor(Math.random() * 80) + 70}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Feedback Positif
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <ThumbsDown className="w-8 h-8 text-red-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-red-600">
                    {Math.floor(Math.random() * 20) + 5}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Feedback Negatif
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-600">4.2</div>
                  <div className="text-sm text-muted-foreground">
                    Rating Rata-rata
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Heart className="w-8 h-8 text-pink-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-pink-600">
                    {Math.floor(Math.random() * 200) + 50}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total Feedback
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Feedback */}
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle>Feedback Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    user: "user123",
                    rating: 5,
                    comment: "Rekomendasi sangat akurat dengan selera saya!",
                    date: "2024-01-20",
                  },
                  {
                    user: "musiclover",
                    rating: 4,
                    comment: "Bagus, tapi bisa lebih variatif lagi",
                    date: "2024-01-19",
                  },
                  {
                    user: "rockfan",
                    rating: 5,
                    comment: "Lagu rock yang direkomendasikan sangat tepat",
                    date: "2024-01-18",
                  },
                ].map((feedback, index) => (
                  <div
                    key={index}
                    className="p-4 bg-background/50 rounded-lg space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{feedback.user}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < feedback.rating
                                  ? "text-yellow-500 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {feedback.date}
                      </span>
                    </div>
                    <p className="text-sm">{feedback.comment}</p>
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
