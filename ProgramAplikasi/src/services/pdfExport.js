export const generatePDFReport = (data, type = "recommendation") => {
  // Create HTML content for PDF based on type
  const htmlContent =
    type === "analytics"
      ? generateAnalyticsReport(data)
      : generateHTMLReport(data);

  // Create a blob with HTML content
  const blob = new Blob([htmlContent], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  // Open in new window for printing
  const printWindow = window.open(url, "_blank");
  if (printWindow) {
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
        URL.revokeObjectURL(url);
      }, 250);
    };
  }
};

const generateAnalyticsReport = (data) => {
  const currentDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laporan Analytics - Music Recommendation System</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 40px;
            padding-bottom: 20px;
            border-bottom: 3px solid #6366f1;
        }

        .header h1 {
            color: #6366f1;
            font-size: 28px;
            margin-bottom: 10px;
        }

        .header p {
            color: #666;
            font-size: 16px;
        }

        .section {
            margin-bottom: 30px;
            padding: 20px;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #6366f1;
        }

        .section h2 {
            color: #1e293b;
            margin-bottom: 15px;
            font-size: 20px;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }

        .stat-card {
            background: white;
            padding: 15px;
            border-radius: 6px;
            text-align: center;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        .stat-number {
            font-size: 24px;
            font-weight: bold;
            color: #6366f1;
            margin-bottom: 5px;
        }

        .stat-label {
            font-size: 12px;
            color: #666;
            text-transform: uppercase;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        .table th, .table td {
            padding: 10px;
            text-align: left;
            border-bottom: 1px solid #e2e8f0;
        }

        .table th {
            background: #6366f1;
            color: white;
            font-weight: 600;
        }

        .table tr:nth-child(even) {
            background: #f8fafc;
        }

        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            color: #666;
            font-size: 12px;
        }

        @media print {
            body { margin: 0; padding: 15px; }
            .section { break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📊 Laporan Analytics</h1>
        <p>Music Recommendation System</p>
        <p>Periode: ${data.period === "week" ? "Minggu Ini" : data.period === "month" ? "Bulan Ini" : "Hari Ini"}</p>
        <p>Tanggal: ${currentDate}</p>
    </div>

    <div class="section">
        <h2>📈 Statistik Utama</h2>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number">${data.totalUsers || 0}</div>
                <div class="stat-label">Total Pengguna</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${data.activeUsers || 0}</div>
                <div class="stat-label">Pengguna Aktif</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${data.totalRecommendations || 0}</div>
                <div class="stat-label">Total Rekomendasi</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${(data.satisfactionRate || 0).toFixed(1)}%</div>
                <div class="stat-label">Tingkat Kepuasan</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>🎵 Lagu Terpopuler</h2>
        <table class="table">
            <thead>
                <tr>
                    <th>Ranking</th>
                    <th>Judul Lagu</th>
                    <th>Artis</th>
                    <th>Genre</th>
                    <th>Popularitas</th>
                </tr>
            </thead>
            <tbody>
                ${(data.popularSongs || [])
                  .map(
                    (song, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${song.title || "N/A"}</td>
                        <td>${song.artist || "N/A"}</td>
                        <td>${song.genre || "N/A"}</td>
                        <td>${song.popularity || 0}/100</td>
                    </tr>
                `,
                  )
                  .join("")}
            </tbody>
        </table>
    </div>

    <div class="section">
        <h2>🎭 Distribusi Genre</h2>
        <table class="table">
            <thead>
                <tr>
                    <th>Genre</th>
                    <th>Jumlah Lagu</th>
                    <th>Persentase</th>
                </tr>
            </thead>
            <tbody>
                ${Object.entries(data.genreStats || {})
                  .map(([genre, count]) => {
                    const total = Object.values(data.genreStats || {}).reduce(
                      (a, b) => a + b,
                      0,
                    );
                    const percentage =
                      total > 0 ? ((count / total) * 100).toFixed(1) : 0;
                    return `
                        <tr>
                            <td>${genre}</td>
                            <td>${count}</td>
                            <td>${percentage}%</td>
                        </tr>
                    `;
                  })
                  .join("")}
            </tbody>
        </table>
    </div>

    <div class="section">
        <h2>😊 Distribusi Mood</h2>
        <table class="table">
            <thead>
                <tr>
                    <th>Mood</th>
                    <th>Jumlah Lagu</th>
                    <th>Persentase</th>
                </tr>
            </thead>
            <tbody>
                ${Object.entries(data.moodStats || {})
                  .map(([mood, count]) => {
                    const total = Object.values(data.moodStats || {}).reduce(
                      (a, b) => a + b,
                      0,
                    );
                    const percentage =
                      total > 0 ? ((count / total) * 100).toFixed(1) : 0;
                    return `
                        <tr>
                            <td>${mood}</td>
                            <td>${count}</td>
                            <td>${percentage}%</td>
                        </tr>
                    `;
                  })
                  .join("")}
            </tbody>
        </table>
    </div>

    <div class="footer">
        <p>📄 Laporan ini dibuat secara otomatis oleh Music Recommendation System</p>
        <p>🕐 Dibuat pada: ${currentDate}</p>
        <p>Sistem Analytics - Admin Dashboard</p>
    </div>
</body>
</html>
  `;
};

const generateHTMLReport = (data) => {
  const { title, generatedAt, user, recommendation, summary } = data;

  return `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #9333ea;
            padding-bottom: 20px;
        }

        .header h1 {
            color: #9333ea;
            font-size: 28px;
            margin-bottom: 10px;
        }

        .header .subtitle {
            color: #666;
            font-size: 16px;
        }

        .info-section {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
        }

        .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }

        .section {
            margin-bottom: 30px;
        }

        .section h2 {
            color: #9333ea;
            font-size: 20px;
            margin-bottom: 15px;
            border-left: 4px solid #9333ea;
            padding-left: 10px;
        }

        .song-item {
            background: #fff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 15px;
        }

        .song-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }

        .song-title {
            font-size: 18px;
            font-weight: bold;
            color: #1f2937;
        }

        .song-artist {
            color: #6b7280;
            font-size: 14px;
        }

        .score {
            background: #9333ea;
            color: white;
            padding: 5px 10px;
            border-radius: 20px;
            font-weight: bold;
        }

        .song-details {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-bottom: 10px;
        }

        .detail-item {
            text-align: center;
            padding: 8px;
            background: #f3f4f6;
            border-radius: 4px;
        }

        .detail-label {
            font-size: 12px;
            color: #6b7280;
            text-transform: uppercase;
        }

        .detail-value {
            font-weight: bold;
            color: #1f2937;
        }

        .explanation {
            background: #eff6ff;
            border-left: 4px solid #3b82f6;
            padding: 10px;
            font-style: italic;
            color: #1e40af;
        }

        .summary-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-bottom: 20px;
        }

        .summary-card {
            background: #fff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
        }

        .summary-number {
            font-size: 24px;
            font-weight: bold;
            color: #9333ea;
            margin-bottom: 5px;
        }

        .summary-label {
            color: #6b7280;
            font-size: 14px;
        }

        .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 12px;
        }

        @media print {
            body {
                max-width: none;
                margin: 0;
                padding: 15px;
            }

            .song-item {
                page-break-inside: avoid;
            }

            @page {
                margin: 1cm;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🎵 ${title}</h1>
        <div class="subtitle">Sistem Rekomendasi Musik Knowledge-Based</div>
    </div>

    <div class="info-section">
        <div class="info-row">
            <strong>Tanggal Generate:</strong>
            <span>${new Date(generatedAt).toLocaleString("id-ID")}</span>
        </div>
        ${
          user
            ? `
        <div class="info-row">
            <strong>User:</strong>
            <span>${user.username} (ID: ${user.id})</span>
        </div>
        `
            : ""
        }
        ${
          recommendation
            ? `
        <div class="info-row">
            <strong>ID Rekomendasi:</strong>
            <span>${recommendation.id}</span>
        </div>
        <div class="info-row">
            <strong>Waktu Rekomendasi:</strong>
            <span>${new Date(recommendation.timestamp).toLocaleString("id-ID")}</span>
        </div>
        `
            : ""
        }
    </div>

    ${recommendation ? generateRecommendationSection(recommendation) : ""}
    ${summary ? generateSummarySection(summary) : ""}

    <div class="footer">
        <p>Laporan ini dibuat secara otomatis oleh Sistem Rekomendasi Musik</p>
        <p>© 2024 - Knowledge-Based Music Recommendation System</p>
    </div>
</body>
</html>
  `;
};

const generateRecommendationSection = (recommendation) => {
  const averageScore =
    recommendation.scores.reduce((sum, s) => sum + s.totalScore, 0) /
    recommendation.scores.length;

  return `
    <div class="section">
        <h2>📊 Ringkasan Rekomendasi</h2>
        <div class="summary-grid">
            <div class="summary-card">
                <div class="summary-number">${recommendation.songs.length}</div>
                <div class="summary-label">Total Lagu</div>
            </div>
            <div class="summary-card">
                <div class="summary-number">${(averageScore * 100).toFixed(0)}%</div>
                <div class="summary-label">Rata-rata Kecocokan</div>
            </div>
        </div>

        <div class="info-section">
            <div class="info-row">
                <strong>Genre Preferensi:</strong>
                <span>${recommendation.preferences.preferredGenres.join(", ")}</span>
            </div>
            <div class="info-row">
                <strong>Mood Preferensi:</strong>
                <span>${recommendation.preferences.preferredMoods.join(", ")}</span>
            </div>
            <div class="info-row">
                <strong>Tempo Preferensi:</strong>
                <span>${recommendation.preferences.preferredTempo.join(", ")}</span>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>🎵 Daftar Lagu Rekomendasi</h2>
        ${recommendation.songs
          .map((song, index) => {
            const score = recommendation.scores.find(
              (s) => s.songId === song.id,
            );
            return `
            <div class="song-item">
                <div class="song-header">
                    <div>
                        <div class="song-title">#${index + 1}. ${song.title}</div>
                        <div class="song-artist">oleh ${song.artist}</div>
                    </div>
                    <div class="score">${(score.totalScore * 100).toFixed(0)}%</div>
                </div>

                <div class="song-details">
                    <div class="detail-item">
                        <div class="detail-label">Genre</div>
                        <div class="detail-value">${song.genre}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Mood</div>
                        <div class="detail-value">${song.mood}</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Tempo</div>
                        <div class="detail-value">${song.tempo}</div>
                    </div>
                </div>

                <div class="explanation">
                    <strong>Alasan Rekomendasi:</strong> ${score.explanation}
                </div>

                <div class="song-details" style="margin-top: 10px;">
                    <div class="detail-item">
                        <div class="detail-label">Genre Match</div>
                        <div class="detail-value">${(score.genreMatch * 100).toFixed(0)}%</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Mood Match</div>
                        <div class="detail-value">${(score.moodMatch * 100).toFixed(0)}%</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Tempo Match</div>
                        <div class="detail-value">${(score.tempoMatch * 100).toFixed(0)}%</div>
                    </div>
                </div>
            </div>
          `;
          })
          .join("")}
    </div>
  `;
};

const generateSummarySection = (summary) => {
  return `
    <div class="section">
        <h2>📈 Analisis Sistem</h2>
        <div class="summary-grid">
            <div class="summary-card">
                <div class="summary-number">${summary.totalRecommendations || 0}</div>
                <div class="summary-label">Total Rekomendasi</div>
            </div>
            <div class="summary-card">
                <div class="summary-number">${summary.averageScore ? (summary.averageScore * 100).toFixed(0) : 0}%</div>
                <div class="summary-label">Rata-rata Kepuasan</div>
            </div>
        </div>

        ${
          summary.topGenres && summary.topGenres.length > 0
            ? `
        <div class="info-section">
            <div class="info-row">
                <strong>Genre Paling Populer:</strong>
                <span>${summary.topGenres.slice(0, 3).join(", ")}</span>
            </div>
        </div>
        `
            : ""
        }
    </div>
  `;
};

export const exportRecommendationToPDF = (recommendation, user) => {
  const data = {
    title: "Laporan Rekomendasi Musik Individual",
    generatedAt: new Date().toISOString(),
    user,
    recommendation,
  };

  generatePDFReport(data);
};

export const exportSystemReportToPDF = (recommendations) => {
  const averageScore =
    recommendations.length > 0
      ? recommendations.reduce((sum, rec) => {
          const recAvg =
            rec.scores.reduce((s, score) => s + score.totalScore, 0) /
            rec.scores.length;
          return sum + recAvg;
        }, 0) / recommendations.length
      : 0;

  const genreCount = {};
  recommendations.forEach((rec) => {
    rec.preferences.preferredGenres.forEach((genre) => {
      genreCount[genre] = (genreCount[genre] || 0) + 1;
    });
  });

  const topGenres = Object.entries(genreCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([genre]) => genre);

  const data = {
    title: "Laporan Sistem Rekomendasi Musik",
    generatedAt: new Date().toISOString(),
    summary: {
      totalSongs: recommendations.reduce(
        (sum, rec) => sum + rec.songs.length,
        0,
      ),
      averageScore,
      topGenres,
      recommendations,
    },
  };

  generatePDFReport(data);
};
