import { songsDatabase } from "@/data/songs";

export class KnowledgeBasedRecommendationEngine {
  constructor(songs = songsDatabase) {
    this.songs = songs;
    // Scoring weights (can be configured)
    this.weights = {
      genre: 0.4,
      mood: 0.3,
      tempo: 0.3,
    };
  }

  /**
   * Generate recommendations based on user preferences
   */
  generateRecommendations(userId, preferences, limit = 5) {
    // Step 1: Filter songs based on preferences
    const candidateSongs = this.filterSongsByPreferences(preferences);

    // Step 2: Calculate scores for each candidate song
    const scoredSongs = candidateSongs.map((song) =>
      this.calculateSongScore(song, preferences),
    );

    // Step 3: Sort by total score and get top recommendations
    const topScores = scoredSongs
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, limit);

    // Step 4: Get the actual song objects
    const recommendedSongs = topScores.map((score) =>
      this.songs.find((song) => song.id === score.songId),
    );

    const result = {
      id: this.generateId(),
      userId,
      songs: recommendedSongs,
      preferences,
      scores: topScores,
      timestamp: new Date().toISOString(),
    };

    return result;
  }

  /**
   * Filter songs based on user preferences
   */
  filterSongsByPreferences(preferences) {
    return this.songs.filter((song) => {
      // At least one genre must match
      const genreMatch =
        preferences.preferredGenres.length === 0 ||
        preferences.preferredGenres.includes(song.genre);

      // At least one mood must match
      const moodMatch =
        preferences.preferredMoods.length === 0 ||
        preferences.preferredMoods.includes(song.mood);

      // At least one tempo must match
      const tempoMatch =
        preferences.preferredTempo.length === 0 ||
        preferences.preferredTempo.includes(song.tempo);

      // Year range filtering (if specified)
      const yearMatch =
        !preferences.preferredYearRange ||
        (song.releaseYear >= preferences.preferredYearRange.start &&
          song.releaseYear <= preferences.preferredYearRange.end);

      // Include song if it matches at least one criteria AND year range
      return (genreMatch || moodMatch || tempoMatch) && yearMatch;
    });
  }

  /**
   * Calculate score for a song based on user preferences
   */
  calculateSongScore(song, preferences) {
    // Genre matching score
    const genreMatch = preferences.preferredGenres.includes(song.genre) ? 1 : 0;

    // Mood matching score
    const moodMatch = preferences.preferredMoods.includes(song.mood) ? 1 : 0;

    // Tempo matching score
    const tempoMatch = preferences.preferredTempo.includes(song.tempo) ? 1 : 0;

    // Calculate total weighted score
    const totalScore =
      genreMatch * this.weights.genre +
      moodMatch * this.weights.mood +
      tempoMatch * this.weights.tempo;

    // Generate explanation
    const explanation = this.generateExplanation(song, {
      genreMatch: genreMatch > 0,
      moodMatch: moodMatch > 0,
      tempoMatch: tempoMatch > 0,
    });

    return {
      songId: song.id,
      genreMatch,
      moodMatch,
      tempoMatch,
      totalScore,
      explanation,
    };
  }

  /**
   * Generate human-readable explanation for recommendation
   */
  generateExplanation(song, matches) {
    const reasons = [];

    if (matches.genreMatch) {
      reasons.push(`genre ${song.genre} sesuai preferensi Anda`);
    }

    if (matches.moodMatch) {
      reasons.push(`mood ${song.mood} cocok dengan selera Anda`);
    }

    if (matches.tempoMatch) {
      reasons.push(`tempo ${song.tempo} sesuai dengan yang Anda suka`);
    }

    if (reasons.length === 0) {
      return `Lagu populer dari ${song.artist} yang mungkin Anda suka`;
    }

    return `Direkomendasikan karena ${reasons.join(", ")}`;
  }

  /**
   * Get recommendation analytics
   */
  getRecommendationAnalytics(result) {
    const analytics = {
      totalSongs: result.songs.length,
      averageScore:
        result.scores.reduce((sum, s) => sum + s.totalScore, 0) /
        result.scores.length,
      genreDistribution: this.getGenreDistribution(result.songs),
      moodDistribution: this.getMoodDistribution(result.songs),
      tempoDistribution: this.getTempoDistribution(result.songs),
      popularityRange: {
        min: Math.min(...result.songs.map((s) => s.popularity)),
        max: Math.max(...result.songs.map((s) => s.popularity)),
        average:
          result.songs.reduce((sum, s) => sum + s.popularity, 0) /
          result.songs.length,
      },
      matchQuality: {
        perfect: result.scores.filter((s) => s.totalScore === 1).length,
        good: result.scores.filter(
          (s) => s.totalScore >= 0.7 && s.totalScore < 1,
        ).length,
        fair: result.scores.filter(
          (s) => s.totalScore >= 0.4 && s.totalScore < 0.7,
        ).length,
        poor: result.scores.filter((s) => s.totalScore < 0.4).length,
      },
    };

    return analytics;
  }

  getGenreDistribution(songs) {
    const distribution = {};
    songs.forEach((song) => {
      distribution[song.genre] = (distribution[song.genre] || 0) + 1;
    });
    return distribution;
  }

  getMoodDistribution(songs) {
    const distribution = {};
    songs.forEach((song) => {
      distribution[song.mood] = (distribution[song.mood] || 0) + 1;
    });
    return distribution;
  }

  getTempoDistribution(songs) {
    const distribution = {};
    songs.forEach((song) => {
      distribution[song.tempo] = (distribution[song.tempo] || 0) + 1;
    });
    return distribution;
  }

  generateId() {
    return `rec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Update recommendation weights (for admin configuration)
   */
  updateWeights(newWeights) {
    // Ensure weights sum to 1
    const total = newWeights.genre + newWeights.mood + newWeights.tempo;
    this.weights = {
      genre: newWeights.genre / total,
      mood: newWeights.mood / total,
      tempo: newWeights.tempo / total,
    };
  }

  /**
   * Get current algorithm configuration
   */
  getConfiguration() {
    return {
      weights: { ...this.weights },
      totalSongs: this.songs.length,
      availableGenres: [...new Set(this.songs.map((s) => s.genre))],
      availableMoods: [...new Set(this.songs.map((s) => s.mood))],
      availableTempos: [...new Set(this.songs.map((s) => s.tempo))],
    };
  }
}

// Export singleton instance
export const recommendationEngine = new KnowledgeBasedRecommendationEngine();

// Utility functions for working with recommendations
export const getStoredRecommendations = (userId) => {
  const stored = localStorage.getItem(`recommendations_${userId}`);
  return stored ? JSON.parse(stored) : [];
};

export const saveRecommendation = (recommendation) => {
  const existing = getStoredRecommendations(recommendation.userId);
  const updated = [recommendation, ...existing].slice(0, 50); // Keep last 50 recommendations
  localStorage.setItem(
    `recommendations_${recommendation.userId}`,
    JSON.stringify(updated),
  );
};

export const getUserPreferences = (userId) => {
  const stored = localStorage.getItem(`preferences_${userId}`);
  return stored ? JSON.parse(stored) : null;
};

export const saveUserPreferences = (userId, preferences) => {
  localStorage.setItem(`preferences_${userId}`, JSON.stringify(preferences));
};
