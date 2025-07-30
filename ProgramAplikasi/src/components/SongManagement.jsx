import React, { useState, useEffect } from "react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  songsDatabase,
  musicGenres,
  musicMoods,
  musicTempos,
} from "@/data/songs";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Music,
  Save,
  X,
  Filter,
  Download,
  Upload,
} from "lucide-react";

export const SongManagement = () => {
  const [songs, setSongs] = useState(songsDatabase);
  const [filteredSongs, setFilteredSongs] = useState(songsDatabase);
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
    duration: "",
    releaseYear: new Date().getFullYear(),
    popularity: 50,
    energy: 0.5,
    danceability: 0.5,
    valence: 0.5,
    acousticness: 0.5,
  });

  // Load custom songs from localStorage
  useEffect(() => {
    const customSongs = localStorage.getItem("customSongs");
    if (customSongs) {
      try {
        const parsed = JSON.parse(customSongs);
        setSongs(parsed);
        setFilteredSongs(parsed);
      } catch (error) {
        console.error("Error loading custom songs:", error);
      }
    }
  }, []);

  // Filter songs based on search and filters
  useEffect(() => {
    let filtered = songs;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (song) =>
          song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
          song.genre.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Genre filter
    if (filterGenre !== "all") {
      filtered = filtered.filter((song) => song.genre === filterGenre);
    }

    // Mood filter
    if (filterMood !== "all") {
      filtered = filtered.filter((song) => song.mood === filterMood);
    }

    setFilteredSongs(filtered);
  }, [songs, searchTerm, filterGenre, filterMood]);

  const handleAddSong = () => {
    if (!newSong.title || !newSong.artist || !newSong.genre || !newSong.mood) {
      return;
    }

    const song = {
      id: `custom_${Date.now()}`,
      title: newSong.title,
      artist: newSong.artist,
      genre: newSong.genre,
      mood: newSong.mood,
      tempo: newSong.tempo,
      duration: newSong.duration || "3:00",
      releaseYear: newSong.releaseYear || new Date().getFullYear(),
      popularity: newSong.popularity || 50,
      energy: newSong.energy || 0.5,
      danceability: newSong.danceability || 0.5,
      valence: newSong.valence || 0.5,
      acousticness: newSong.acousticness || 0.5,
    };

    const updatedSongs = [...songs, song];
    setSongs(updatedSongs);
    setNewSong({
      title: "",
      artist: "",
      genre: "",
      mood: "",
      tempo: "Medium",
      duration: "",
      releaseYear: new Date().getFullYear(),
      popularity: 50,
      energy: 0.5,
      danceability: 0.5,
      valence: 0.5,
      acousticness: 0.5,
    });
    setShowAddDialog(false);

    // Save to localStorage
    localStorage.setItem("customSongs", JSON.stringify(updatedSongs));
  };

  const handleEditSong = (song) => {
    setEditingSong(song);
    setNewSong(song);
    setShowAddDialog(true);
  };

  const handleUpdateSong = () => {
    if (!editingSong || !newSong.title || !newSong.artist) return;

    const updatedSongs = songs.map((song) =>
      song.id === editingSong.id ? { ...song, ...newSong } : song,
    );

    setSongs(updatedSongs);
    setEditingSong(null);
    setNewSong({
      title: "",
      artist: "",
      genre: "",
      mood: "",
      tempo: "Medium",
      duration: "",
      releaseYear: new Date().getFullYear(),
      popularity: 50,
      energy: 0.5,
      danceability: 0.5,
      valence: 0.5,
      acousticness: 0.5,
    });
    setShowAddDialog(false);

    // Save to localStorage
    localStorage.setItem("customSongs", JSON.stringify(updatedSongs));
  };

  const handleDeleteSong = (songId) => {
    const updatedSongs = songs.filter((song) => song.id !== songId);
    setSongs(updatedSongs);

    // Save to localStorage
    localStorage.setItem("customSongs", JSON.stringify(updatedSongs));
  };

  const exportSongs = () => {
    const dataStr = JSON.stringify(songs, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = "songs_database.json";

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="glass-effect border-white/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="w-6 h-6 text-primary" />
            Manajemen Lagu
          </CardTitle>
          <CardDescription>
            Kelola database lagu untuk sistem rekomendasi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Cari lagu, artis, atau genre..."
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
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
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
                  <SelectItem key={mood} value={mood}>
                    {mood}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Dialog
          open={showAddDialog}
          onOpenChange={(open) => {
            setShowAddDialog(open);
            if (!open) {
              setEditingSong(null);
              setNewSong({
                title: "",
                artist: "",
                genre: "",
                mood: "",
                tempo: "Medium",
                duration: "",
                releaseYear: new Date().getFullYear(),
                popularity: 50,
                energy: 0.5,
                danceability: 0.5,
                valence: 0.5,
                acousticness: 0.5,
              });
            }
          }}
        >
          <DialogTrigger asChild>
            <Button className="music-gradient hover:opacity-90 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Lagu
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingSong ? "Edit Lagu" : "Tambah Lagu Baru"}
              </DialogTitle>
              <DialogDescription>
                {editingSong
                  ? "Ubah informasi lagu yang dipilih"
                  : "Tambahkan lagu baru ke database"}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Judul Lagu</Label>
                  <Input
                    id="title"
                    value={newSong.title || ""}
                    onChange={(e) =>
                      setNewSong({ ...newSong, title: e.target.value })
                    }
                    placeholder="Masukkan judul lagu"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="artist">Artis</Label>
                  <Input
                    id="artist"
                    value={newSong.artist || ""}
                    onChange={(e) =>
                      setNewSong({ ...newSong, artist: e.target.value })
                    }
                    placeholder="Masukkan nama artis"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="genre">Genre</Label>
                  <Select
                    value={newSong.genre || ""}
                    onValueChange={(value) =>
                      setNewSong({ ...newSong, genre: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih genre" />
                    </SelectTrigger>
                    <SelectContent>
                      {musicGenres.map((genre) => (
                        <SelectItem key={genre} value={genre}>
                          {genre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mood">Mood</Label>
                  <Select
                    value={newSong.mood || ""}
                    onValueChange={(value) =>
                      setNewSong({ ...newSong, mood: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih mood" />
                    </SelectTrigger>
                    <SelectContent>
                      {musicMoods.map((mood) => (
                        <SelectItem key={mood} value={mood}>
                          {mood}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tempo">Tempo</Label>
                  <Select
                    value={newSong.tempo || "Medium"}
                    onValueChange={(value) =>
                      setNewSong({ ...newSong, tempo: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {musicTempos.map((tempo) => (
                        <SelectItem key={tempo} value={tempo}>
                          {tempo}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Durasi</Label>
                  <Input
                    id="duration"
                    value={newSong.duration || ""}
                    onChange={(e) =>
                      setNewSong({ ...newSong, duration: e.target.value })
                    }
                    placeholder="3:30"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Tahun Rilis</Label>
                  <Input
                    id="year"
                    type="number"
                    value={newSong.releaseYear || ""}
                    onChange={(e) =>
                      setNewSong({
                        ...newSong,
                        releaseYear: parseInt(e.target.value),
                      })
                    }
                    placeholder="2024"
                  />
                </div>
              </div>

              {/* Audio Features */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium">Audio Features</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Popularity: {newSong.popularity || 50}</Label>
                    <Slider
                      value={[newSong.popularity || 50]}
                      onValueChange={(value) =>
                        setNewSong({ ...newSong, popularity: value[0] })
                      }
                      max={100}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>
                      Energy: {((newSong.energy || 0.5) * 100).toFixed(0)}%
                    </Label>
                    <Slider
                      value={[(newSong.energy || 0.5) * 100]}
                      onValueChange={(value) =>
                        setNewSong({ ...newSong, energy: value[0] / 100 })
                      }
                      max={100}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>
                      Danceability:{" "}
                      {((newSong.danceability || 0.5) * 100).toFixed(0)}%
                    </Label>
                    <Slider
                      value={[(newSong.danceability || 0.5) * 100]}
                      onValueChange={(value) =>
                        setNewSong({ ...newSong, danceability: value[0] / 100 })
                      }
                      max={100}
                      step={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>
                      Valence: {((newSong.valence || 0.5) * 100).toFixed(0)}%
                    </Label>
                    <Slider
                      value={[(newSong.valence || 0.5) * 100]}
                      onValueChange={(value) =>
                        setNewSong({ ...newSong, valence: value[0] / 100 })
                      }
                      max={100}
                      step={1}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowAddDialog(false)}
                >
                  <X className="w-4 h-4 mr-2" />
                  Batal
                </Button>
                <Button
                  onClick={editingSong ? handleUpdateSong : handleAddSong}
                  className="music-gradient hover:opacity-90 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingSong ? "Update" : "Simpan"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="outline" onClick={exportSongs}>
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {filteredSongs.length}
              </div>
              <div className="text-sm text-muted-foreground">Total Lagu</div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {new Set(songs.map((s) => s.genre)).size}
              </div>
              <div className="text-sm text-muted-foreground">Genre</div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {new Set(songs.map((s) => s.artist)).size}
              </div>
              <div className="text-sm text-muted-foreground">Artis</div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-effect border-white/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {Math.round(
                  songs.reduce((acc, song) => acc + song.popularity, 0) /
                    songs.length,
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                Rata-rata Popularitas
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
                <TableHead>Tahun</TableHead>
                <TableHead>Popularitas</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSongs.map((song) => (
                <TableRow key={song.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{song.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {song.artist}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{song.genre}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{song.mood}</Badge>
                  </TableCell>
                  <TableCell>{song.tempo}</TableCell>
                  <TableCell>{song.releaseYear}</TableCell>
                  <TableCell>{song.popularity}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditSong(song)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Hapus Lagu</AlertDialogTitle>
                            <AlertDialogDescription>
                              Apakah Anda yakin ingin menghapus "{song.title}"
                              oleh {song.artist}? Tindakan ini tidak dapat
                              dibatalkan.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteSong(song.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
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

      {filteredSongs.length === 0 && (
        <Alert>
          <AlertDescription>
            Tidak ada lagu yang ditemukan dengan kriteria pencarian saat ini.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};
