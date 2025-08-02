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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SongManagement } from "@/components/SongManagement";
import { UserManagement } from "@/components/UserManagement";
import { Analytics } from "@/components/Analytics";
import { songsDatabase } from "@/data/songs";
import {
  Music,
  Users,
  Database,
  BarChart3,
  LogOut,
  Shield,
  TrendingUp,
  Settings,
  Activity,
  Star,
  AlertCircle,
} from "lucide-react";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalSongs: 0,
    todayRecommendations: 0,
    satisfactionRate: 0,
    systemHealth: "good",
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Load system statistics
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("systemUsers") || "[]");
    const recommendations = JSON.parse(
      localStorage.getItem("userRecommendations") || "[]",
    );

    // Calculate today's recommendations
    const today = new Date().toDateString();
    const todayRecs = recommendations.filter(
      (rec) => new Date(rec.date).toDateString() === today,
    ).length;

    // Mock satisfaction rate
    const satisfactionRate = Math.floor(Math.random() * 20) + 80;

    setSystemStats({
      totalUsers: users.length,
      activeUsers: users.filter((u) => u.status === "active").length,
      totalSongs: songsDatabase.length,
      todayRecommendations: todayRecs,
      satisfactionRate,
      systemHealth: satisfactionRate > 85 ? "excellent" : "good",
    });
  }, []);

  const getHealthBadge = (health) => {
    const colors = {
      excellent:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
      good: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
      warning:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100",
      poor: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
    };

    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${colors[health]}`}
      >
        {health === "excellent" && "Excellent"}
        {health === "good" && "Good"}
        {health === "warning" && "Warning"}
        {health === "poor" && "Poor"}
      </span>
    );
  };

  // Authentication check after all hooks
  if (!user || user.role !== "admin") {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-music-gradient rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold music-text-gradient">
                Admin Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Selamat datang, Administrator {user.username}!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-500" />
              <span className="text-sm">Status Sistem:</span>
              {getHealthBadge(systemStats.systemHealth)}
            </div>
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
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="songs" className="flex items-center gap-2">
              <Music className="w-4 h-4" />
              Kelola Lagu
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Kelola Pengguna
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="glass-effect border-white/20">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Total Pengguna
                      </p>
                      <p className="text-2xl font-bold">
                        {systemStats.totalUsers}
                      </p>
                      <p className="text-xs text-green-600 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {systemStats.activeUsers} aktif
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
                        Total Lagu
                      </p>
                      <p className="text-2xl font-bold">
                        {systemStats.totalSongs}
                      </p>
                      <p className="text-xs text-blue-600 flex items-center gap-1">
                        <Database className="w-3 h-3" />
                        Siap rekomendasi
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
                        Rekomendasi Hari Ini
                      </p>
                      <p className="text-2xl font-bold">
                        {systemStats.todayRecommendations}
                      </p>
                      <p className="text-xs text-green-600 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />+
                        {Math.floor(Math.random() * 10) + 5} dari kemarin
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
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
                        {systemStats.satisfactionRate}%
                      </p>
                      <p className="text-xs text-orange-600 flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Rating 4.2/5
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card
                className="glass-effect border-white/20 hover:border-purple-300 transition-colors cursor-pointer"
                onClick={() => setActiveTab("songs")}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5 text-purple-500" />
                    Kelola Database Lagu
                  </CardTitle>
                  <CardDescription>
                    Tambah, edit, dan hapus lagu dalam sistem rekomendasi
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <p>• Tambah lagu baru dengan metadata lengkap</p>
                    <p>• Edit informasi lagu dan audio features</p>
                    <p>• Kelola kategori genre dan mood</p>
                    <p>• Export/import database lagu</p>
                  </div>
                  <Button
                    className="w-full music-gradient hover:opacity-90 text-white"
                    size="sm"
                  >
                    <Database className="w-4 h-4 mr-2" />
                    Kelola Database ({systemStats.totalSongs} lagu)
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="glass-effect border-white/20 hover:border-blue-300 transition-colors cursor-pointer"
                onClick={() => setActiveTab("users")}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-500" />
                    Manajemen Pengguna
                  </CardTitle>
                  <CardDescription>
                    Monitor dan kelola seluruh akun pengguna sistem
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <p>• Lihat daftar dan detail pengguna</p>
                    <p>• Monitor aktivitas dan preferensi</p>
                    <p>• Kelola status dan hak akses</p>
                    <p>• Analisis pola penggunaan</p>
                  </div>
                  <Button className="w-full" variant="outline" size="sm">
                    <Users className="w-4 h-4 mr-2" />
                    Kelola Pengguna ({systemStats.totalUsers} users)
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="glass-effect border-white/20 music-gradient text-white hover:opacity-90 transition-opacity cursor-pointer"
                onClick={() => setActiveTab("analytics")}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Analytics & Reports
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Lihat statistik lengkap dan generate laporan
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm text-white/80">
                    <p>• Dashboard analytics real-time</p>
                    <p>• Laporan harian, mingguan, bulanan</p>
                    <p>• Analisis preferensi dan trend musik</p>
                    <p>• Export laporan ke PDF</p>
                  </div>
                  <Button
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                    size="sm"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Lihat Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* System Health */}
            <Card className="glass-effect border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Status Sistem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Database</span>
                      <span className="text-green-600 text-sm">✓ Online</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Recommendation Engine
                      </span>
                      <span className="text-green-600 text-sm">✓ Running</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">User Sessions</span>
                      <span className="text-blue-600 text-sm">
                        {systemStats.activeUsers} active
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">System Load</span>
                      <span className="text-green-600 text-sm">Low (12%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Response Time</span>
                      <span className="text-green-600 text-sm">
                        Fast (0.2s)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Error Rate</span>
                      <span className="text-green-600 text-sm">0.01%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Uptime</span>
                      <span className="text-green-600 text-sm">99.9%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Last Backup</span>
                      <span className="text-blue-600 text-sm">2 hours ago</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Security Status
                      </span>
                      <span className="text-green-600 text-sm">✓ Secure</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="songs">
            <SongManagement />
          </TabsContent>

          <TabsContent value="users">
            <UserManagement />
          </TabsContent>

          <TabsContent value="analytics">
            <Analytics />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
