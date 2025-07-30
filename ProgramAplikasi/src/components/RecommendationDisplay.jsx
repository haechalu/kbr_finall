import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RecommendationRadar } from "@/components/RadarChart";
import { exportRecommendationToPDF } from "@/services/pdfExport";
import { useAuth } from "@/context/AuthContext";
import {
  Play,
  Heart,
  Share2,
  Download,
  Music,
  Star,
  Clock,
  Calendar,
  TrendingUp,
  ThumbsUp,
  ThumbsDown,
  Info,
} from "lucide-react";

export const RecommendationDisplay = ({
  recommendation,
  onFeedback,
  onDownloadPDF,
  className = "",
}) => {
  const { user } = useAuth();
  const [feedback, setFeedback] = useState(recommendation.feedback || null);

  const handleFeedback = (type) => {
    setFeedback(type);
    if (onFeedback) {
      onFeedback(recommendation.id, type);
    }
  };

  const handleDownloadPDF = () => {
    if (onDownloadPDF) {
      onDownloadPDF(recommendation);
    } else {
      exportRecommendationToPDF(
        recommendation,
        user ? { username: user.username, id: user.id } : undefined,
      );
    }
  };

  const averageScore =
    recommendation.scores.reduce((sum, s) => sum + s.totalScore, 0) /
    recommendation.scores.length;

  const getScoreColor = (score) => {
    if (score >= 0.8) return "text-green-600 dark:text-green-400";
    if (score >= 0.6) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreLabel = (score) => {
    if (score >= 0.8) return "Sangat Cocok";
    if (score >= 0.6) return "Cocok";
    if (score >= 0.4) return "Cukup Cocok";
    return "Kurang Cocok";
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <Card className="glass-effect border-white/20">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Music className="w-6 h-6 text-primary" />
              Rekomendasi Musik untuk Anda
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1">
                <Star className="w-3 h-3" />
                {(averageScore * 100).toFixed(0)}% Match
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(recommendation.timestamp).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {recommendation.songs.length} lagu
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Berdasarkan preferensi:{" "}
              {recommendation.preferences.preferredGenres.join(", ")} •{" "}
              {recommendation.preferences.preferredMoods.join(", ")}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                Unduh PDF
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Bagikan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="songs" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="songs">Daftar Lagu</TabsTrigger>
          <TabsTrigger value="analysis">Analisis</TabsTrigger>
          <TabsTrigger value="details">Detail</TabsTrigger>
        </TabsList>

        {/* Songs List */}
        <TabsContent value="songs" className="space-y-4">
          <div className="grid gap-4">
            {recommendation.songs.map((song, index) => {
              const score = recommendation.scores.find(
                (s) => s.songId === song.id,
              );
              return (
                <Card
                  key={song.id}
                  className="glass-effect border-white/20 hover:shadow-music transition-all duration-200"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-music-gradient rounded-lg flex items-center justify-center text-white font-bold">
                          #{index + 1}
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-semibold text-lg">
                            {song.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {song.artist} • {song.releaseYear}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary">{song.genre}</Badge>
                            <Badge variant="outline">{song.mood}</Badge>
                            <Badge variant="outline">{song.tempo}</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-medium ${getScoreColor(score.totalScore)}`}
                          >
                            {getScoreLabel(score.totalScore)}
                          </span>
                          <div
                            className={`text-2xl font-bold ${getScoreColor(score.totalScore)}`}
                          >
                            {(score.totalScore * 100).toFixed(0)}%
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <Play className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Heart className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="text-sm text-muted-foreground">
                        <Info className="w-4 h-4 inline mr-1" />
                        {score.explanation}
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Genre: </span>
                          <Progress
                            value={score.genreMatch * 100}
                            className="h-2 mt-1"
                          />
                        </div>
                        <div>
                          <span className="text-muted-foreground">Mood: </span>
                          <Progress
                            value={score.moodMatch * 100}
                            className="h-2 mt-1"
                          />
                        </div>
                        <div>
                          <span className="text-muted-foreground">Tempo: </span>
                          <Progress
                            value={score.tempoMatch * 100}
                            className="h-2 mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Analisis Kecocokan</CardTitle>
              </CardHeader>
              <CardContent>
                <RecommendationRadar
                  genreMatch={averageScore}
                  moodMatch={averageScore}
                  tempoMatch={averageScore}
                />
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle>Statistik Rekomendasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {recommendation.songs.length}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Lagu
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {(averageScore * 100).toFixed(0)}%
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Rata-rata Match
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Perfect Match (80-100%)</span>
                    <span>
                      {
                        recommendation.scores.filter((s) => s.totalScore >= 0.8)
                          .length
                      }{" "}
                      lagu
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Good Match (60-79%)</span>
                    <span>
                      {
                        recommendation.scores.filter(
                          (s) => s.totalScore >= 0.6 && s.totalScore < 0.8,
                        ).length
                      }{" "}
                      lagu
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Fair Match (40-59%)</span>
                    <span>
                      {
                        recommendation.scores.filter(
                          (s) => s.totalScore >= 0.4 && s.totalScore < 0.6,
                        ).length
                      }{" "}
                      lagu
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Details Tab */}
        <TabsContent value="details" className="space-y-4">
          <Card className="glass-effect border-white/20">
            <CardHeader>
              <CardTitle>Detail Perhitungan</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lagu</TableHead>
                    <TableHead>Genre</TableHead>
                    <TableHead>Mood</TableHead>
                    <TableHead>Tempo</TableHead>
                    <TableHead>Total Skor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recommendation.scores.map((score) => {
                    const song = recommendation.songs.find(
                      (s) => s.id === score.songId,
                    );
                    return (
                      <TableRow key={score.songId}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{song.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {song.artist}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={score.genreMatch * 100}
                              className="h-2 w-16"
                            />
                            <span className="text-sm">
                              {(score.genreMatch * 100).toFixed(0)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={score.moodMatch * 100}
                              className="h-2 w-16"
                            />
                            <span className="text-sm">
                              {(score.moodMatch * 100).toFixed(0)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress
                              value={score.tempoMatch * 100}
                              className="h-2 w-16"
                            />
                            <span className="text-sm">
                              {(score.tempoMatch * 100).toFixed(0)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div
                            className={`font-semibold ${getScoreColor(score.totalScore)}`}
                          >
                            {(score.totalScore * 100).toFixed(0)}%
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Feedback Section */}
      <Card className="glass-effect border-white/20">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Bagaimana rekomendasi ini?</h3>
              <p className="text-sm text-muted-foreground">
                Feedback Anda membantu kami memberikan rekomendasi yang lebih
                baik
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={feedback === "like" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFeedback("like")}
                className={
                  feedback === "like"
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : ""
                }
              >
                <ThumbsUp className="w-4 h-4 mr-2" />
                Suka
              </Button>
              <Button
                variant={feedback === "dislike" ? "default" : "outline"}
                size="sm"
                onClick={() => handleFeedback("dislike")}
                className={
                  feedback === "dislike"
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : ""
                }
              >
                <ThumbsDown className="w-4 h-4 mr-2" />
                Tidak Suka
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
