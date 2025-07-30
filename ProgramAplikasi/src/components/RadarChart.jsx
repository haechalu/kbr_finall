import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";

export const MusicRadarChart = ({ data, title, className = "" }) => {
  return (
    <div className={`w-full ${className}`}>
      {title && (
        <h3 className="text-lg font-semibold text-center mb-4">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid className="opacity-30" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-foreground"
          />
          <PolarRadiusAxis
            angle={60}
            domain={[0, 1]}
            tick={{ fontSize: 10, fill: "currentColor" }}
            className="text-muted-foreground"
          />
          <Radar
            name="Skor Kecocokan"
            dataKey="score"
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={0.3}
            strokeWidth={2}
            dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: "20px",
              fontSize: "12px",
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Component specifically for recommendation results
export const RecommendationRadar = ({
  genreMatch,
  moodMatch,
  tempoMatch,
  className = "",
}) => {
  const data = [
    {
      subject: "Genre",
      score: genreMatch,
      fullMark: 1,
    },
    {
      subject: "Mood",
      score: moodMatch,
      fullMark: 1,
    },
    {
      subject: "Tempo",
      score: tempoMatch,
      fullMark: 1,
    },
  ];

  return (
    <MusicRadarChart
      data={data}
      title="Analisis Kecocokan"
      className={className}
    />
  );
};

// Component for user preference visualization
export const PreferenceRadar = ({ preferences, className = "" }) => {
  const data = [
    {
      subject: "Genre",
      score: preferences.genrePreference,
      fullMark: 1,
    },
    {
      subject: "Mood",
      score: preferences.moodPreference,
      fullMark: 1,
    },
    {
      subject: "Tempo",
      score: preferences.tempoPreference,
      fullMark: 1,
    },
    ...(preferences.artistPreference !== undefined
      ? [
          {
            subject: "Artist",
            score: preferences.artistPreference,
            fullMark: 1,
          },
        ]
      : []),
  ];

  return (
    <MusicRadarChart
      data={data}
      title="Profil Preferensi Anda"
      className={className}
    />
  );
};
