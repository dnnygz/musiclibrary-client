"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { playlistsApi, songsApi, aiApi } from "@/lib/api"
import type { PlaylistWithSongs, Song, AIRecommendation } from "@/lib/types"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Sparkles, Plus, Wand2 } from "lucide-react"
import { formatDuration } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import { PlaylistCanciones } from "@/components/playlists/PlaylistSongs"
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
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function PlaylistDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [playlist, setPlaylist] = useState<PlaylistWithSongs | null>(null)
  const [allSongs, setAllSongs] = useState<Song[]>([])
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [aiLoading, setAiLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([])

  useEffect(() => {
    if (params.id) {
      loadPlaylist()
      loadAllSongs()
    }
  }, [params.id])

  useEffect(() => {
    if (searchQuery) {
      const filtered = allSongs.filter(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.artist.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredSongs(filtered)
    } else {
      setFilteredSongs(allSongs)
    }
  }, [searchQuery, allSongs])

  const loadPlaylist = async () => {
    try {
      setLoading(true)
      const data = await playlistsApi.getById(params.id as string)
      setPlaylist(data)
    } catch (error) {
      console.error("Error loading playlist:", error)
      toast({
        title: "Error",
        description: "No se pudo cargar la playlist",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const loadAllSongs = async () => {
    try {
      const data = await songsApi.getAll()
      setAllSongs(data)
      setFilteredSongs(data)
    } catch (error) {
      console.error("Error loading songs:", error)
    }
  }

  const handleRemoveSong = async (songId: string) => {
    try {
      await playlistsApi.removeSong(params.id as string, songId)
      toast({
        title: "Éxito",
        description: "Canción eliminada de la playlist",
      })
      loadPlaylist()
    } catch (error) {
      console.error("Error removing song:", error)
      toast({
        title: "Error",
        description: "No se pudo eliminar la canción",
        variant: "destructive",
      })
    }
  }

  const handleAddSong = async (songId: string) => {
    try {
      await playlistsApi.addSong(params.id as string, songId)
      toast({
        title: "Éxito",
        description: "Canción agregada a la playlist",
      })
      loadPlaylist()
    } catch (error) {
      console.error("Error adding song:", error)
      toast({
        title: "Error",
        description: "No se pudo agregar la canción",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async () => {
    try {
      await playlistsApi.delete(params.id as string)
      toast({
        title: "Éxito",
        description: "Playlist eliminada correctamente",
      })
      router.push("/playlists")
    } catch (error) {
      console.error("Error deleting playlist:", error)
      toast({
        title: "Error",
        description: "No se pudo eliminar la playlist",
        variant: "destructive",
      })
    }
  }

  const handleGenerateDescription = async () => {
    if (!playlist?.songs || playlist.songs.length === 0) {
      toast({
        title: "Error",
        description: "La playlist debe tener canciones para generar una descripción",
        variant: "destructive",
      })
      return
    }

    try {
      setAiLoading(true)
      const { description } = await aiApi.describePlaylist(playlist.songs)
      await playlistsApi.update(params.id as string, { description })
      toast({
        title: "Éxito",
        description: "Descripción generada correctamente",
      })
      loadPlaylist()
    } catch (error) {
      console.error("Error generating description:", error)
      toast({
        title: "Error",
        description: "No se pudo generar la descripción",
        variant: "destructive",
      })
    } finally {
      setAiLoading(false)
    }
  }

  const handleGetRecommendations = async () => {
    if (!playlist?.songs || playlist.songs.length === 0) {
      toast({
        title: "Error",
        description: "La playlist debe tener canciones para obtener recomendaciones",
        variant: "destructive",
      })
      return
    }

    try {
      setAiLoading(true)
      const { recommendations } = await aiApi.recommendSongs(playlist.songs, 5)
      setRecommendations(recommendations)
    } catch (error) {
      console.error("Error getting recommendations:", error)
      toast({
        title: "Error",
        description: "No se pudieron obtener recomendaciones",
        variant: "destructive",
      })
    } finally {
      setAiLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!playlist) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Playlist no encontrada</p>
      </div>
    )
  }

  const totalDuration = playlist.songs?.reduce((acc, song) => acc + song.duration, 0) || 0
  const songImages = playlist.songs?.slice(0, 4).map((s) => s.image_url).filter(Boolean) || []
  const playlistSongIds = playlist.songs?.map((s) => s.id) || []

  return (
    <div className="space-y-6">
      <Header
        title={playlist.name}
        showBack
        action={
          <div className="flex gap-2">
            <Link href={`/playlists/${playlist.id}/edit`}>
              <Button variant="outline">
                <Pencil className="h-4 w-4 mr-2" />
                Editar
              </Button>
            </Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>¿Eliminar playlist?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta acción no se puede deshacer. Se eliminará permanentemente la playlist "{playlist.name}".
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>
                    Eliminar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        }
      />

      {/* Header with collage */}
      <Card>
        <CardContent className="p-0">
          <div className="h-64 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-t-3xl relative overflow-hidden">
            {songImages.length > 0 ? (
              <div className="grid grid-cols-2 h-full">
                {songImages.slice(0, 4).map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ))}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <span className="text-white text-6xl font-bold">
                  {playlist.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-700 mb-2">{playlist.name}</h2>
                {playlist.description && (
                  <p className="text-gray-600 mb-4">{playlist.description}</p>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{playlist.songs?.length ?? 0} canciones</span>
                  <span>•</span>
                  <span>{formatDuration(totalDuration)}</span>
                </div>
                {playlist.tags.length > 0 && (
                  <div className="flex gap-2 mt-4 flex-wrap">
                    {playlist.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                onClick={handleGenerateDescription}
                disabled={aiLoading || !playlist.songs || playlist.songs.length === 0}
              >
                <Wand2 className="h-4 w-4 mr-2" />
                {aiLoading ? "Generando..." : "Generar Descripción con IA"}
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Canciones
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Agregar Canciones</DialogTitle>
                    <DialogDescription>
                      Busca y selecciona canciones para agregar a esta playlist
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label>Buscar</Label>
                      <Input
                        placeholder="Buscar canciones..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {filteredSongs
                        .filter((s) => !playlistSongIds.includes(s.id))
                        .map((song) => (
                          <div
                            key={song.id}
                            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/60 backdrop-blur-sm transition-all"
                          >
                            {song.image_url ? (
                              <img
                                src={song.image_url}
                                alt={song.title}
                                className="h-10 w-10 rounded-xl object-cover"
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400" />
                            )}
                            <div className="flex-1">
                              <p className="font-medium text-sm">{song.title}</p>
                              <p className="text-xs text-gray-500">{song.artist}</p>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => handleAddSong(song.id)}
                            >
                              Agregar
                            </Button>
                          </div>
                        ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Songs List */}
      <PlaylistCanciones
        songs={playlist.songs || []}
        onRemove={handleRemoveSong}
      />

      {/* AI Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-sky-500" />
              Recomendaciones de IA
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleGetRecommendations}
              disabled={aiLoading || !playlist.songs || playlist.songs.length === 0}
              className="w-full"
            >
              {aiLoading ? "Obteniendo..." : "Obtener Recomendaciones"}
            </Button>
            {recommendations.length > 0 && (
              <div className="space-y-3">
                {recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm"
                  >
                    <p className="font-semibold text-gray-700">
                      {rec.title} - {rec.artist}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{rec.reason}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

