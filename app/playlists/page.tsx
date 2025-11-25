"use client"

import { useEffect, useState } from "react"
import { playlistsApi } from "@/lib/api"
import type { Playlist } from "@/lib/types"
import { PlaylistCard } from "@/components/playlists/PlaylistCard"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import { EmptyState } from "@/components/shared/EmptyState"

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    loadPlaylists()
  }, [])

  const loadPlaylists = async () => {
    try {
      setLoading(true)
      const data = await playlistsApi.getAll()
      setPlaylists(data)
    } catch (error) {
      console.error("Error loading playlists:", error)
      toast({
        title: "Error",
        description: "No se pudieron cargar las playlists",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Header
        title="Playlists"
        action={
          <Button onClick={() => router.push("/playlists/new")}>
            <Plus className="h-4 w-4 mr-2" />
            Nueva Playlist
          </Button>
        }
      />
      {playlists.length === 0 ? (
        <EmptyState
          title="No hay playlists"
          description="Crea tu primera playlist para comenzar"
          action={
            <Button onClick={() => router.push("/playlists/new")}>
              <Plus className="h-4 w-4 mr-2" />
              Crear Playlist
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </div>
  )
}

