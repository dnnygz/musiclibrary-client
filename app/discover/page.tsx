"use client"

import { useState, useEffect } from "react"
import { aiApi, songsApi } from "@/lib/api"
import type { Song } from "@/lib/types"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Search, Wand2, Music } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { formatDuration } from "@/lib/utils"
import { playlistsApi } from "@/lib/api"

export default function DescubrirPage() {
  const { toast } = useToast()
  const [semanticQuery, setSemanticQuery] = useState("")
  const [semanticResults, setSemanticResults] = useState<Song[]>([])
  const [semanticLoading, setSemanticLoading] = useState(false)

  const [seedSongs, setSeedSongs] = useState<Song[]>([])
  const [allSongs, setAllSongs] = useState<Song[]>([])
  const [numberOfSongs, setNumberOfSongs] = useState(10)
  const [generatedPlaylist, setGeneratedPlaylist] = useState<Song[]>([])
  const [playlistLoading, setPlaylistLoading] = useState(false)

  const [selectedPlaylist, setSelectedPlaylist] = useState<string>("")
  const [playlists, setPlaylists] = useState<any[]>([])
  const [nameStyle, setNameStyle] = useState<"creative" | "descriptive" | "fun">("creative")
  const [generatedNames, setGeneratedNames] = useState<string[]>([])
  const [nameLoading, setNameLoading] = useState(false)

  useEffect(() => {
    loadSongs()
    loadPlaylists()
  }, [])

  const loadSongs = async () => {
    try {
      const data = await songsApi.getAll()
      setAllSongs(data)
    } catch (error) {
      console.error("Error loading songs:", error)
    }
  }

  const loadPlaylists = async () => {
    try {
      const data = await playlistsApi.getAll()
      setPlaylists(data)
    } catch (error) {
      console.error("Error loading playlists:", error)
    }
  }

  const handleSemanticSearch = async () => {
    if (!semanticQuery.trim()) {
      toast({
        title: "Error",
        description: "Por favor ingresa una búsqueda",
        variant: "destructive",
      })
      return
    }

    try {
      setSemanticLoading(true)
      const { songs } = await aiApi.semanticSearch(semanticQuery, 10)
      setSemanticResults(songs)
    } catch (error) {
      console.error("Error in semantic search:", error)
      toast({
        title: "Error",
        description: "No se pudo realizar la búsqueda semántica",
        variant: "destructive",
      })
    } finally {
      setSemanticLoading(false)
    }
  }

  const handleGeneratePlaylist = async () => {
    if (seedSongs.length === 0) {
      toast({
        title: "Error",
        description: "Selecciona al menos una canción semilla",
        variant: "destructive",
      })
      return
    }

    try {
      setPlaylistLoading(true)
      const { recommendations } = await aiApi.recommendSongs(seedSongs, numberOfSongs)
      // Map recommendations to actual songs if available
      const recommendedSongs = recommendations.map((rec) => {
        const found = allSongs.find(
          (s) => s.title === rec.title && s.artist === rec.artist
        )
        return found || { title: rec.title, artist: rec.artist } as any
      })
      setGeneratedPlaylist(recommendedSongs as Song[])
    } catch (error) {
      console.error("Error generating playlist:", error)
      toast({
        title: "Error",
        description: "No se pudo generar la playlist",
        variant: "destructive",
      })
    } finally {
      setPlaylistLoading(false)
    }
  }

  const handleGenerateNames = async () => {
    if (!selectedPlaylist) {
      toast({
        title: "Error",
        description: "Selecciona una playlist",
        variant: "destructive",
      })
      return
    }

    try {
      setNameLoading(true)
      const playlist = await playlistsApi.getById(selectedPlaylist)
      if (!playlist.songs || playlist.songs.length === 0) {
        toast({
          title: "Error",
          description: "La playlist debe tener canciones",
          variant: "destructive",
        })
        return
      }
      const { names } = await aiApi.generatePlaylistName(playlist.songs, nameStyle)
      setGeneratedNames(names)
    } catch (error) {
      console.error("Error generating names:", error)
      toast({
        title: "Error",
        description: "No se pudieron generar nombres",
        variant: "destructive",
      })
    } finally {
      setNameLoading(false)
    }
  }

  const toggleSeedSong = (song: Song) => {
    if (seedSongs.find((s) => s.id === song.id)) {
      setSeedSongs(seedSongs.filter((s) => s.id !== song.id))
    } else {
      setSeedSongs([...seedSongs, song])
    }
  }

  return (
    <div className="space-y-8">
      <Header title="Descubrir" />
      <p className="text-gray-600">Explora nuevas canciones y genera contenido con IA</p>

      {/* Semantic Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-sky-500" />
            Búsqueda Semántica
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Describe la música que buscas...</Label>
            <Input
              placeholder='Ej: "canciones alegres para correr", "rock melancólico de los 90s"'
              value={semanticQuery}
              onChange={(e) => setSemanticQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSemanticSearch()
                }
              }}
            />
            <p className="text-xs text-gray-500">
              Ejemplos: "música relajante para estudiar", "energía para el gimnasio", "jazz suave"
            </p>
          </div>
          <Button onClick={handleSemanticSearch} disabled={semanticLoading} className="w-full">
            {semanticLoading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Buscando...
              </>
            ) : (
              <>
                <Search className="h-4 w-4 mr-2" />
                Buscar
              </>
            )}
          </Button>
          {semanticResults.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {semanticResults.map((song) => (
                <Link
                  key={song.id || `${song.title}-${song.artist}`}
                  href={song.id ? `/songs/${song.id}` : "#"}
                  className="glass-card p-4 rounded-2xl hover:shadow-aero-lg transition-all duration-300"
                >
                  {song.image_url ? (
                    <img
                      src={song.image_url}
                      alt={song.title}
                      className="w-full h-32 object-cover rounded-xl mb-3"
                    />
                  ) : (
                    <div className="w-full h-32 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center mb-3">
                      <Music className="h-8 w-8 text-white" />
                    </div>
                  )}
                  <h4 className="font-semibold text-gray-700 line-clamp-1">{song.title}</h4>
                  <p className="text-sm text-gray-500 line-clamp-1">{song.artist}</p>
                  {song.duration && (
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDuration(song.duration)}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generate Playlist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-sky-500" />
            Generar Playlist Inteligente
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Elegir canciones semilla (múltiple selección)</Label>
            <div className="max-h-48 overflow-y-auto space-y-2 p-4 rounded-2xl bg-white/40 backdrop-blur-sm">
              {allSongs.slice(0, 20).map((song) => (
                <div
                  key={song.id}
                  onClick={() => toggleSeedSong(song)}
                  className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all ${
                    seedSongs.find((s) => s.id === song.id)
                      ? "bg-sky-100 border-2 border-sky-400"
                      : "hover:bg-white/60"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={!!seedSongs.find((s) => s.id === song.id)}
                    onChange={() => toggleSeedSong(song)}
                    className="rounded"
                  />
                  {song.image_url ? (
                    <img
                      src={song.image_url}
                      alt={song.title}
                      className="h-8 w-8 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-sky-400 to-emerald-400" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{song.title}</p>
                    <p className="text-xs text-gray-500">{song.artist}</p>
                  </div>
                </div>
              ))}
            </div>
            {seedSongs.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {seedSongs.map((song) => (
                  <Badge key={song.id} variant="default">
                    {song.title}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label>Número de canciones a generar (5-20)</Label>
            <Input
              type="number"
              min="5"
              max="20"
              value={numberOfSongs}
              onChange={(e) => setNumberOfSongs(parseInt(e.target.value) || 10)}
            />
          </div>
          <Button onClick={handleGeneratePlaylist} disabled={playlistLoading} className="w-full">
            {playlistLoading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Generando...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generar
              </>
            )}
          </Button>
          {generatedPlaylist.length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="font-semibold text-lg">Playlist Generada</h3>
              <div className="space-y-2">
                {generatedPlaylist.map((song, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-3 rounded-2xl bg-white/60 backdrop-blur-sm"
                  >
                    <span className="text-sm font-medium text-gray-500 w-6">{idx + 1}</span>
                    {song.image_url ? (
                      <img
                        src={song.image_url}
                        alt={song.title}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-sky-400 to-emerald-400" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{song.title}</p>
                      <p className="text-xs text-gray-500">{song.artist}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generate Names */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-sky-500" />
            Generador de Nombres
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Elegir playlist existente</Label>
            <Select value={selectedPlaylist} onValueChange={setSelectedPlaylist}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar playlist" />
              </SelectTrigger>
              <SelectContent>
                {playlists.map((playlist) => (
                  <SelectItem key={playlist.id} value={playlist.id}>
                    {playlist.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Estilo</Label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="style"
                  value="creative"
                  checked={nameStyle === "creative"}
                  onChange={(e) => setNameStyle(e.target.value as any)}
                  className="rounded"
                />
                <span>Creativo</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="style"
                  value="descriptive"
                  checked={nameStyle === "descriptive"}
                  onChange={(e) => setNameStyle(e.target.value as any)}
                  className="rounded"
                />
                <span>Descriptivo</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="style"
                  value="fun"
                  checked={nameStyle === "fun"}
                  onChange={(e) => setNameStyle(e.target.value as any)}
                  className="rounded"
                />
                <span>Divertido</span>
              </label>
            </div>
          </div>
          <Button onClick={handleGenerateNames} disabled={nameLoading} className="w-full">
            {nameLoading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Generando...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4 mr-2" />
                Generar Nombres
              </>
            )}
          </Button>
          {generatedNames.length > 0 && (
            <div className="mt-6 space-y-4">
              <h3 className="font-semibold text-lg">Sugerencias de Nombres</h3>
              <div className="space-y-2">
                {generatedNames.map((name, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm flex items-center justify-between"
                  >
                    <p className="font-medium">{name}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        try {
                          await playlistsApi.update(selectedPlaylist, { name })
                          toast({
                            title: "Éxito",
                            description: "Nombre actualizado",
                          })
                        } catch (error) {
                          toast({
                            title: "Error",
                            description: "No se pudo actualizar el nombre",
                            variant: "destructive",
                          })
                        }
                      }}
                    >
                      Aplicar
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

