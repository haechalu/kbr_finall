import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Music, Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-radial-gradient"></div>
      <div className="absolute inset-0 bg-music-gradient opacity-5"></div>

      {/* Theme toggle */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md relative z-10">
        <Card className="glass-effect shadow-music-lg border-white/20">
          <CardContent className="pt-8 pb-8 text-center space-y-6">
            {/* Icon */}
            <div className="mx-auto w-20 h-20 bg-music-gradient rounded-full flex items-center justify-center shadow-music">
              <Music className="w-10 h-10 text-white" />
            </div>

            {/* Error Message */}
            <div className="space-y-3">
              <h1 className="text-6xl font-bold music-text-gradient">404</h1>
              <h2 className="text-2xl font-semibold">
                Halaman Tidak Ditemukan
              </h2>
              <p className="text-muted-foreground">
                Oops! Halaman yang Anda cari tidak dapat ditemukan. Mungkin URL
                salah atau halaman telah dipindahkan.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                asChild
                className="w-full music-gradient hover:opacity-90 text-white font-semibold py-3 shadow-music"
              >
                <Link to="/login">
                  <Home className="w-4 h-4 mr-2" />
                  Kembali ke Beranda
                </Link>
              </Button>

              <Button
                variant="outline"
                onClick={() => window.history.back()}
                className="w-full bg-white/10 hover:bg-white/20 border-white/30"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Halaman Sebelumnya
              </Button>
            </div>

            {/* Path Info */}
            <div className="text-xs text-muted-foreground bg-white/10 dark:bg-black/20 rounded-lg p-3">
              <p>Path yang dicoba: {location.pathname}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;
