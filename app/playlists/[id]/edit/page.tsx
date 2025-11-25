"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { playlistsApi } from "@/lib/api"
import type { Playlist } from "@/lib/types"
import { PlaylistForm } from "@/components/playlists/PlaylistForm"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"

export default function EditarPlaylistPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [playlist, setPlaylist] = useState<Playlist | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      loadPlaylist()
    }
  }, [params.id])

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

  const handleSubmit = async (updatedPlaylist: Parameters<typeof playlistsApi.update>[1]) => {
    try {
      await playlistsApi.update(params.id as string, updatedPlaylist)
      toast({
        title: "Éxito",
        description: "Playlist actualizada correctamente",
      })
      router.push(`/playlists/${params.id}`)
    } catch (error) {
      console.error("Error updating playlist:", error)
      toast({
        title: "Error",
        description: "No se pudo actualizar la playlist",
        variant: "destructive",
      })
      throw error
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

  return (
    <div className="space-y-6">
      <Header title="Editar Playlist" showBack />
      <Card>
        <CardHeader>
          <CardTitle>Información de la Playlist</CardTitle>
        </CardHeader>
        <CardContent>
          <PlaylistForm
            playlist={playlist}
            onSubmit={handleSubmit}
            onCancel={() => router.push(`/playlists/${params.id}`)}
          />
        </CardContent>
      </Card>
    </div>
  )
}

