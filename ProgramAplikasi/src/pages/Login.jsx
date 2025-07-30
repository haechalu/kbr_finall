import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Music, Loader2, Eye, EyeOff, Users, Shield } from "lucide-react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if already logged in
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(username, password);
    if (success && user) {
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-radial-gradient"></div>
      <div className="absolute inset-0 bg-music-gradient opacity-5"></div>

      {/* Floating music notes animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-4xl opacity-10 animate-float">
          🎵
        </div>
        <div
          className="absolute top-40 right-20 text-2xl opacity-10 animate-bounce-gentle"
          style={{ animationDelay: "1s" }}
        >
          🎶
        </div>
        <div
          className="absolute bottom-40 left-20 text-3xl opacity-10 animate-float"
          style={{ animationDelay: "2s" }}
        >
          🎼
        </div>
        <div
          className="absolute bottom-20 right-10 text-2xl opacity-10 animate-bounce-gentle"
          style={{ animationDelay: "3s" }}
        >
          🎧
        </div>
      </div>

      {/* Theme toggle */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Card className="glass-effect shadow-music-lg border-white/20">
          <CardHeader className="text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-music-gradient rounded-full flex items-center justify-center shadow-music">
              <Music className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold music-text-gradient">
                Sistem Rekomendasi Musik
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Masuk untuk mendapatkan rekomendasi musik yang dipersonalisasi
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="bg-white/50 dark:bg-black/20 border-white/30 focus:border-primary/50 backdrop-blur-sm"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-white/50 dark:bg-black/20 border-white/30 focus:border-primary/50 backdrop-blur-sm pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full music-gradient hover:opacity-90 text-white font-semibold py-3 shadow-music"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sedang masuk...
                  </>
                ) : (
                  "Masuk"
                )}
              </Button>
            </form>

            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Belum punya akun?{" "}
                <Link
                  to="/register"
                  className="text-primary hover:underline font-medium"
                >
                  Daftar sekarang
                </Link>
              </p>
            </div>

            {/* Demo accounts info */}
            <div className="border-t border-white/20 pt-4 space-y-3">
              <p className="text-xs text-center text-muted-foreground mb-3">
                Akun Demo:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white/10 dark:bg-black/20 rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
                    <Users className="w-3 h-3" />
                    User
                  </div>
                  <p className="text-muted-foreground">user / user123</p>
                </div>
                <div className="bg-white/10 dark:bg-black/20 rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-1 text-purple-600 dark:text-purple-400 font-medium">
                    <Shield className="w-3 h-3" />
                    Admin
                  </div>
                  <p className="text-muted-foreground">admin / admin123</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
