// src/components/PreferencesForm.jsx

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { musicGenres, musicMoods } from "@/data/songs";
import useApi from "@/hooks/useApi"; // Impor hook kita
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export const PreferencesForm = () => {
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedMoods, setSelectedMoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const api = useApi(); // Inisialisasi hook api

    // Efek untuk mengambil preferensi saat komponen dimuat
    useEffect(() => {
        const fetchPreferences = async () => {
            try {
                setLoading(true);
                // Gunakan api() untuk mengambil data dari endpoint yang aman
                const data = await api('preferences/'); 
                setSelectedGenres(data.preferred_genres || []);
                setSelectedMoods(data.preferred_moods || []);
            } catch (error) {
                console.error("Gagal mengambil preferensi:", error);
                toast.error("Gagal mengambil preferensi Anda.");
            } finally {
                setLoading(false);
            }
        };

        fetchPreferences();
    }, []); // Dependensi kosong agar hanya berjalan sekali

    const handleGenreChange = (genre) => {
        setSelectedGenres((prev) =>
            prev.includes(genre)
                ? prev.filter((g) => g !== genre)
                : [...prev, genre]
        );
    };

    const handleMoodChange = (mood) => {
        setSelectedMoods((prev) =>
            prev.includes(mood)
                ? prev.filter((m) => m !== mood)
                : [...prev, mood]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Gunakan api() untuk mengirim data dengan metode PUT
            await api('preferences/', {
                method: 'PUT',
                body: JSON.stringify({
                    preferred_genres: selectedGenres,
                    preferred_moods: selectedMoods,
                }),
            });
            toast.success("Preferensi berhasil disimpan!");
        } catch (error) {
            console.error("Gagal menyimpan preferensi:", error);
            toast.error("Gagal menyimpan preferensi Anda.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center p-8">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Preferensi Musik Anda</CardTitle>
                <CardDescription>Pilih genre dan mood yang Anda sukai untuk rekomendasi yang lebih baik.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Genre Section */}
                    <div className="space-y-2">
                        <h4 className="font-medium">Genre Favorit</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {musicGenres.map((genre) => (
                                <div key={genre} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`genre-${genre}`}
                                        checked={selectedGenres.includes(genre)}
                                        onCheckedChange={() => handleGenreChange(genre)}
                                    />
                                    <Label htmlFor={`genre-${genre}`}>{genre}</Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mood Section */}
                    <div className="space-y-2">
                        <h4 className="font-medium">Mood yang Sering Didengar</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {musicMoods.map((mood) => (
                                <div key={mood} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`mood-${mood}`}
                                        checked={selectedMoods.includes(mood)}
                                        onCheckedChange={() => handleMoodChange(mood)}
                                    />
                                    <Label htmlFor={`mood-${mood}`}>{mood}</Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={loading}>
                            {loading ? "Menyimpan..." : "Simpan Preferensi"}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};