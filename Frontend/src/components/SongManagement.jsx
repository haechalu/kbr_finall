import React, { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { musicGenres, musicMoods, musicTempos } from "@/data/songs"; // Kita masih butuh ini untuk filter
import { Plus, Edit, Trash2, Search, Music, Save, X, Download } from "lucide-react";

// Ambil URL API dari environment variable
const API_URL = `${import.meta.env.VITE_API_URL}/songs/`;

export const SongManagement = () => {
    // STATE UTAMA: Hanya menyimpan daftar lagu dari server
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State untuk filter dan dialog
    const [searchTerm, setSearchTerm] = useState("");
    const [filterGenre, setFilterGenre] = useState("all");
    const [filterMood, setFilterMood] = useState("all");
    const [showAddDialog, setShowAddDialog] = useState(false);
    const [editingSong, setEditingSong] = useState(null);
    const [newSong, setNewSong] = useState({
        title: "",
        artist: "",
        genre: "",
        mood: "",
        tempo: "Medium",
    });
    
    // Fungsi untuk mengambil semua lagu dari backend
    const fetchSongs = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Gagal mengambil data lagu');
            }
            const data = await response.json();
            setSongs(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // useEffect untuk mengambil data saat komponen pertama kali dimuat
    useEffect(() => {
        fetchSongs();
    }, []);

    // Filter lagu menggunakan useMemo agar lebih efisien
    const filteredSongs = useMemo(() => {
        return songs.filter(song => {
            const searchMatch = searchTerm === "" ||
                song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                song.artist.toLowerCase().includes(searchTerm.toLowerCase());
            
            const genreMatch = filterGenre === "all" || song.genre === filterGenre;
            const moodMatch = filterMood === "all" || song.mood === filterMood;

            return searchMatch && genreMatch && moodMatch;
        });
    }, [songs, searchTerm, filterGenre, filterMood]);


    const handleAddSong = async () => {
        if (!newSong.title || !newSong.artist || !newSong.genre || !newSong.mood) {
            return;
        }
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newSong),
            });
            if (!response.ok) throw new Error('Gagal menambahkan lagu');
            await fetchSongs(); // Ambil data terbaru dari server
            setShowAddDialog(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditSong = (song) => {
        setEditingSong(song);
        setNewSong(song); // Isi form dengan data lagu yang akan diedit
        setShowAddDialog(true);
    };

    const handleUpdateSong = async () => {
        if (!editingSong) return;
        try {
            const response = await fetch(`${API_URL}${editingSong.id}/`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newSong),
            });
            if (!response.ok) throw new Error('Gagal mengupdate lagu');
            await fetchSongs(); // Ambil data terbaru dari server
            setShowAddDialog(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteSong = async (songId) => {
        try {
            const response = await fetch(`${API_URL}${songId}/`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Gagal menghapus lagu');
            await fetchSongs(); // Ambil data terbaru dari server
        } catch (err) {
            console.error(err);
        }
    };

    // Fungsi untuk mereset form saat dialog ditutup/dibuka
    const resetForm = () => {
        setEditingSong(null);
        setNewSong({
            title: "",
            artist: "",
            genre: "",
            mood: "",
            tempo: "Medium",
        });
    };
    
    const exportSongs = () => {
        const dataStr = JSON.stringify(songs, null, 2);
        const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
        const exportFileDefaultName = "songs_database.json";
        const linkElement = document.createElement("a");
        linkElement.setAttribute("href", dataUri);
        linkElement.setAttribute("download", exportFileDefaultName);
        linkElement.click();
    };


    if (loading) return <div>Memuat data lagu...</div>;
    if (error) return <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>;

    return (
        <div className="space-y-6">
            {/* Header and Filter */}
            <Card className="glass-effect border-white/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Music className="w-6 h-6 text-primary" />
                        Manajemen Lagu
                    </CardTitle>
                    <CardDescription>Kelola database lagu untuk sistem rekomendasi</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                <Input
                                    placeholder="Cari lagu atau artis..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>
                         <Select value={filterGenre} onValueChange={setFilterGenre}>
                           <SelectTrigger className="w-[180px]">
                               <SelectValue placeholder="Filter Genre" />
                           </SelectTrigger>
                           <SelectContent>
                               <SelectItem value="all">Semua Genre</SelectItem>
                               {musicGenres.map((genre) => (
                                   <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                               ))}
                           </SelectContent>
                       </Select>
                       <Select value={filterMood} onValueChange={setFilterMood}>
                           <SelectTrigger className="w-[180px]">
                               <SelectValue placeholder="Filter Mood" />
                           </SelectTrigger>
                           <SelectContent>
                               <SelectItem value="all">Semua Mood</SelectItem>
                               {musicMoods.map((mood) => (
                                   <SelectItem key={mood} value={mood}>{mood}</SelectItem>
                               ))}
                           </SelectContent>
                       </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
                <Dialog open={showAddDialog} onOpenChange={(open) => {
                    setShowAddDialog(open);
                    if (!open) resetForm();
                }}>
                    <DialogTrigger asChild>
                        <Button className="music-gradient hover:opacity-90 text-white" onClick={resetForm}>
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Lagu
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{editingSong ? "Edit Lagu" : "Tambah Lagu Baru"}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                             <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Judul Lagu</Label>
                                    <Input id="title" value={newSong.title} onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}/>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="artist">Artis</Label>
                                    <Input id="artist" value={newSong.artist} onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}/>
                                </div>
                            </div>
                             <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>Genre</Label>
                                    <Select value={newSong.genre} onValueChange={(value) => setNewSong({ ...newSong, genre: value })}>
                                        <SelectTrigger><SelectValue placeholder="Pilih genre" /></SelectTrigger>
                                        <SelectContent>
                                            {musicGenres.map((genre) => (<SelectItem key={genre} value={genre}>{genre}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Mood</Label>
                                    <Select value={newSong.mood} onValueChange={(value) => setNewSong({ ...newSong, mood: value })}>
                                        <SelectTrigger><SelectValue placeholder="Pilih mood" /></SelectTrigger>
                                        <SelectContent>
                                            {musicMoods.map((mood) => (<SelectItem key={mood} value={mood}>{mood}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Tempo</Label>
                                    <Select value={newSong.tempo} onValueChange={(value) => setNewSong({ ...newSong, tempo: value })}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            {musicTempos.map((tempo) => (<SelectItem key={tempo} value={tempo}>{tempo}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                                    <X className="w-4 h-4 mr-2" /> Batal
                                </Button>
                                <Button onClick={editingSong ? handleUpdateSong : handleAddSong} className="music-gradient hover:opacity-90 text-white">
                                    <Save className="w-4 h-4 mr-2" /> {editingSong ? "Update" : "Simpan"}
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
                <Button variant="outline" onClick={exportSongs}>
                    <Download className="w-4 h-4 mr-2" /> Export Data
                </Button>
            </div>

            {/* Stats Cards (Tidak perlu diubah) */}
            {/* ... */}
            
            {/* Songs Table */}
            <Card className="glass-effect border-white/20">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Lagu</TableHead>
                                <TableHead>Genre</TableHead>
                                <TableHead>Mood</TableHead>
                                <TableHead>Tempo</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredSongs.map((song) => (
                                <TableRow key={song.id}>
                                    <TableCell>
                                        <div className="font-medium">{song.title}</div>
                                        <div className="text-sm text-muted-foreground">{song.artist}</div>
                                    </TableCell>
                                    <TableCell><Badge variant="secondary">{song.genre}</Badge></TableCell>
                                    <TableCell><Badge variant="outline">{song.mood}</Badge></TableCell>
                                    <TableCell>{song.tempo}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="outline" size="sm" onClick={() => handleEditSong(song)}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Hapus Lagu</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            Apakah Anda yakin ingin menghapus "{song.title}"? Tindakan ini permanen.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Batal</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDeleteSong(song.id)} className="bg-red-600 hover:bg-red-700">
                                                            Hapus
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {filteredSongs.length === 0 && !loading && (
                <Alert><AlertDescription>Tidak ada lagu yang ditemukan.</AlertDescription></Alert>
            )}
        </div>
    );
};