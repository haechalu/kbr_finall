import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  musicGenres,
  musicMoods,
  musicTempos,
  musicReleaseYears,
} from "@/data/songs";
import { useAuth } from "@/context/AuthContext";
import {
  getUserPreferences,
  saveUserPreferences,
} from "@/services/recommendationEngine";
import { Music, Settings, Save, RefreshCw } from "lucide-react";

export const PreferencesForm = ({ onSave, onCancel, className = "" }) => {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState({
    preferredGenres: [],
    preferredMoods: [],
    preferredTempo: [],
    preferredYearRange: null,
  });
  const [selectedYearRange, setSelectedYearRange] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Load existing preferences on mount
  useEffect(() => {
    if (user) {
      const stored = getUserPreferences(user.id);
      if (stored) {
        setPreferences(stored);
        if (stored.preferredYearRange) {
          if (
            stored.preferredYearRange.start === stored.preferredYearRange.end
          ) {
            setSelectedYearRange(stored.preferredYearRange.start.toString());
          } else {
            setSelectedYearRange("custom");
          }
        }
      }
    }
  }, [user]);

  const handleGenreChange = (genre, checked) => {
    setPreferences((prev) => ({
      ...prev,
      preferredGenres: checked
        ? [...prev.preferredGenres, genre]
        : prev.preferredGenres.filter((g) => g !== genre),
    }));
  };

  const handleMoodChange = (mood, checked) => {
    setPreferences((prev) => ({
      ...prev,
      preferredMoods: checked
        ? [...prev.preferredMoods, mood]
        : prev.preferredMoods.filter((m) => m !== mood),
    }));
  };

  const handleTempoChange = (tempo, checked) => {
    setPreferences((prev) => ({
      ...prev,
      preferredTempo: checked
        ? [...prev.preferredTempo, tempo]
        : prev.preferredTempo.filter((t) => t !== tempo),
    }));
  };

  const handleYearRangeChange = (value) => {
    setSelectedYearRange(value);

    if (value === "all") {
      setPreferences((prev) => ({
        ...prev,
        preferredYearRange: null,
      }));
    } else {
      const currentYear = new Date().getFullYear();
      let yearRange = null;

      switch (value) {
        case "2020s":
          yearRange = { start: 2020, end: currentYear };
          break;
        case "2010s":
          yearRange = { start: 2010, end: 2019 };
          break;
        case "2000s":
          yearRange = { start: 2000, end: 2009 };
          break;
        case "1990s":
          yearRange = { start: 1990, end: 1999 };
          break;
        case "classic":
          yearRange = { start: 1950, end: 1989 };
          break;
        default:
          // Specific year
          const year = parseInt(value);
          if (!isNaN(year)) {
            yearRange = { start: year, end: year };
          }
          break;
      }

      setPreferences((prev) => ({
        ...prev,
        preferredYearRange: yearRange,
      }));
    }
  };

  const handleSave = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      saveUserPreferences(user.id, preferences);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);

      if (onSave) {
        onSave(preferences);
      }
    } catch (error) {
      console.error("Error saving preferences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPreferences({
      preferredGenres: [],
      preferredMoods: [],
      preferredTempo: [],
    });
  };

  const isFormValid =
    preferences.preferredGenres.length > 0 ||
    preferences.preferredMoods.length > 0 ||
    preferences.preferredTempo.length > 0;

  return (
    <div className={`space-y-6 ${className}`}>
      {isSaved && (
        <Alert className="border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200">
          <Settings className="h-4 w-4" />
          <AlertDescription>
            Preferensi berhasil disimpan! Rekomendasi selanjutnya akan
            disesuaikan dengan preferensi baru Anda.
          </AlertDescription>
        </Alert>
      )}

      {/* Genre Preferences */}
      <Card className="glass-effect border-white/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="w-5 h-5 text-primary" />
            Genre Musik Favorit
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Pilih genre musik yang Anda sukai (minimal 1)
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {musicGenres.map((genre) => (
              <div key={genre} className="flex items-center space-x-2">
                <Checkbox
                  id={`genre-${genre}`}
                  checked={preferences.preferredGenres.includes(genre)}
                  onCheckedChange={(checked) =>
                    handleGenreChange(genre, checked)
                  }
                />
                <Label
                  htmlFor={`genre-${genre}`}
                  className="text-sm font-medium"
                >
                  {genre}
                </Label>
              </div>
            ))}
          </div>
          {preferences.preferredGenres.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-2">
                Genre terpilih:
              </p>
              <div className="flex flex-wrap gap-2">
                {preferences.preferredGenres.map((genre) => (
                  <Badge key={genre} variant="secondary">
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mood Preferences */}
      <Card className="glass-effect border-white/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-primary">😊</span>
            Mood Musik
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Pilih mood musik yang sesuai dengan preferensi Anda
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {musicMoods.map((mood) => (
              <div key={mood} className="flex items-center space-x-2">
                <Checkbox
                  id={`mood-${mood}`}
                  checked={preferences.preferredMoods.includes(mood)}
                  onCheckedChange={(checked) => handleMoodChange(mood, checked)}
                />
                <Label htmlFor={`mood-${mood}`} className="text-sm font-medium">
                  {mood}
                </Label>
              </div>
            ))}
          </div>
          {preferences.preferredMoods.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-2">
                Mood terpilih:
              </p>
              <div className="flex flex-wrap gap-2">
                {preferences.preferredMoods.map((mood) => (
                  <Badge key={mood} variant="secondary">
                    {mood}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tempo Preferences */}
      <Card className="glass-effect border-white/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-primary">🎵</span>
            Tempo Musik
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Pilih kecepatan musik yang Anda sukai
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {musicTempos.map((tempo) => (
              <div key={tempo} className="flex items-center space-x-2">
                <Checkbox
                  id={`tempo-${tempo}`}
                  checked={preferences.preferredTempo.includes(tempo)}
                  onCheckedChange={(checked) =>
                    handleTempoChange(tempo, checked)
                  }
                />
                <Label
                  htmlFor={`tempo-${tempo}`}
                  className="text-sm font-medium"
                >
                  {tempo === "Slow"
                    ? "Lambat"
                    : tempo === "Medium"
                      ? "Sedang"
                      : "Cepat"}{" "}
                  ({tempo})
                </Label>
              </div>
            ))}
          </div>
          {preferences.preferredTempo.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-2">
                Tempo terpilih:
              </p>
              <div className="flex flex-wrap gap-2">
                {preferences.preferredTempo.map((tempo) => (
                  <Badge key={tempo} variant="secondary">
                    {tempo === "Slow"
                      ? "Lambat"
                      : tempo === "Medium"
                        ? "Sedang"
                        : "Cepat"}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Year Range Preferences */}
      <Card className="glass-effect border-white/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-primary">📅</span>
            Tahun Rilis Musik
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Pilih periode tahun rilis musik yang Anda sukai (opsional)
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="year-all"
                  checked={selectedYearRange === "all"}
                  onCheckedChange={() => handleYearRangeChange("all")}
                />
                <Label htmlFor="year-all" className="text-sm font-medium">
                  Semua Tahun
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="year-2020s"
                  checked={selectedYearRange === "2020s"}
                  onCheckedChange={() => handleYearRangeChange("2020s")}
                />
                <Label htmlFor="year-2020s" className="text-sm font-medium">
                  2020an
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="year-2010s"
                  checked={selectedYearRange === "2010s"}
                  onCheckedChange={() => handleYearRangeChange("2010s")}
                />
                <Label htmlFor="year-2010s" className="text-sm font-medium">
                  2010an
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="year-2000s"
                  checked={selectedYearRange === "2000s"}
                  onCheckedChange={() => handleYearRangeChange("2000s")}
                />
                <Label htmlFor="year-2000s" className="text-sm font-medium">
                  2000an
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="year-1990s"
                  checked={selectedYearRange === "1990s"}
                  onCheckedChange={() => handleYearRangeChange("1990s")}
                />
                <Label htmlFor="year-1990s" className="text-sm font-medium">
                  1990an
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="year-classic"
                  checked={selectedYearRange === "classic"}
                  onCheckedChange={() => handleYearRangeChange("classic")}
                />
                <Label htmlFor="year-classic" className="text-sm font-medium">
                  Klasik (≤1989)
                </Label>
              </div>
            </div>

            {/* Specific Years */}
            <div className="border-t pt-4">
              <p className="text-sm font-medium mb-3">
                Atau pilih tahun spesifik:
              </p>
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 max-h-32 overflow-y-auto">
                {musicReleaseYears().map((year) => (
                  <div key={year} className="flex items-center space-x-2">
                    <Checkbox
                      id={`year-${year}`}
                      checked={selectedYearRange === year.toString()}
                      onCheckedChange={() =>
                        handleYearRangeChange(year.toString())
                      }
                    />
                    <Label
                      htmlFor={`year-${year}`}
                      className="text-xs font-medium"
                    >
                      {year}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {preferences.preferredYearRange && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">
                  Tahun terpilih:
                </p>
                <Badge variant="secondary">
                  {preferences.preferredYearRange.start ===
                  preferences.preferredYearRange.end
                    ? preferences.preferredYearRange.start
                    : `${preferences.preferredYearRange.start} - ${preferences.preferredYearRange.end}`}
                </Badge>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={handleSave}
          disabled={!isFormValid || isLoading}
          className="flex-1 music-gradient hover:opacity-90 text-white"
        >
          {isLoading ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isLoading ? "Menyimpan..." : "Simpan Preferensi"}
        </Button>

        <Button
          variant="outline"
          onClick={handleReset}
          disabled={isLoading}
          className="flex-1"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset
        </Button>

        {onCancel && (
          <Button variant="ghost" onClick={onCancel} disabled={isLoading}>
            Batal
          </Button>
        )}
      </div>

      {!isFormValid && (
        <Alert>
          <AlertDescription>
            Silakan pilih minimal satu preferensi untuk mendapatkan rekomendasi
            yang lebih akurat.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};
