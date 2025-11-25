"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { songsApi, playlistsApi } from "@/lib/api"
import type { Song, Playlist } from "@/lib/types"
import { Header } from "@/components/layout/Header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2 } from "lucide-react"
import { formatDuration } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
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
import Link from "next/link"

export default function CancionDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [song, setSong] = useState<Song | null>(null)
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      loadSong()
      loadPlaylists()
    }
  }, [params.id])

  const loadSong = async () => {
    try {
      setLoading(true)
      const data = await songsApi.getById(params.id as string)
      setSong(data)
    } catch (error) {
      console.error("Error loading song:", error)
      toast({
        title: "Error",
        description: "No se pudo cargar la canción",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const loadPlaylists = async () => {
    try {
      const allPlaylists = await playlistsApi.getAll()
      // Filter playlists that contain this song
      const filtered = allPlaylists.filter((p) =>
        p.songs_id?.includes(params.id as string) || p.songs?.some((s) => s.id === params.id)
      )
      setPlaylists(filtered)
    } catch (error) {
      console.error("Error loading playlists:", error)
    }
  }

  const handleDelete = async () => {
    try {
      await songsApi.delete(params.id as string)
      toast({
        title: "Éxito",
        description: "Canción eliminada correctamente",
      })
      router.push("/songs")
    } catch (error) {
      console.error("Error deleting song:", error)
      toast({
        title: "Error",
        description: "No se pudo eliminar la canción",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!song) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Canción no encontrada</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Header
        title={song.title}
        showBack
        action={
          <div className="flex gap-2">
            <Link href={`/songs/${song.id}/edit`}>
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
                  <AlertDialogTitle>¿Eliminar canción?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta acción no se puede deshacer. Se eliminará permanentemente la canción "{song.title}".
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          {song.image_url ? (
            <img
              src={song.image_url}
              alt={song.title}
              className="w-full rounded-3xl shadow-aero-lg object-cover"
            />
          ) : (
            <div className="w-full aspect-square rounded-3xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center shadow-aero-lg">
              <span className="text-white text-6xl font-bold">
                {song.title.charAt(0)}
              </span>
            </div>
          )}
        </div>
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Título</h3>
                  <p className="text-xl font-semibold text-gray-700">{song.title}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Artista</h3>
                  <p className="text-xl font-semibold text-gray-700">{song.artist}</p>
                </div>
                {song.album && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Álbum</h3>
                    <p className="text-xl font-semibold text-gray-700">{song.album}</p>
                  </div>
                )}
                {song.genre && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Género</h3>
                    <p className="text-xl font-semibold text-gray-700">{song.genre}</p>
                  </div>
                )}
                {song.year && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Año</h3>
                    <p className="text-xl font-semibold text-gray-700">{song.year}</p>
                  </div>
                )}
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Duración</h3>
                  <p className="text-xl font-semibold text-gray-700">
                    {formatDuration(song.duration)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {playlists.length > 0 && (
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Playlists que contienen esta canción</h3>
                <div className="space-y-2">
                  {playlists.map((playlist) => (
                    <Link
                      key={playlist.id}
                      href={`/playlists/${playlist.id}`}
                      className="block p-3 rounded-2xl hover:bg-white/60 backdrop-blur-sm transition-all duration-300"
                    >
                      <p className="font-medium text-gray-700">{playlist.name}</p>
                      {playlist.description && (
                        <p className="text-sm text-gray-500">{playlist.description}</p>
                      )}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

