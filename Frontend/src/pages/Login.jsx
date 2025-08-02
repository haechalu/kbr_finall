// src/pages/Login.jsx

import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthContext } from "@/context/AuthContext";
import { Music, Loader2 } from "lucide-react";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    
    // Ambil fungsi 'login' dan status 'loading' dari AuthContext
    const { login, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    // Fungsi handleLogin yang baru, sekarang 'async'
    const handleLogin = async (e) => {
        e.preventDefault();
        setError(""); // Bersihkan error sebelumnya

        const result = await login(username, password);

        if (result.success) {
            navigate("/"); // Arahkan ke dashboard jika berhasil
        } else {
            setError(result.message); // Tampilkan pesan error jika gagal
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-slate-900 p-4">
            <Card className="w-full max-w-sm glass-effect border-white/20">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit mb-4">
                        <Music className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle>Selamat Datang Kembali</CardTitle>
                    <CardDescription>Masuk untuk mendapatkan rekomendasi musik personal</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                                id="username"
                                type="text"
                                placeholder="Masukkan username Anda"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Masukkan password Anda"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full music-gradient text-white" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Memproses...
                                </>
                            ) : (
                                "Masuk"
                            )}
                        </Button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        Belum punya akun?{" "}
                        <Link to="/register" className="underline text-primary">
                            Daftar di sini
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Login;