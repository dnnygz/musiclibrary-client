"use client"

import { useEffect, useState } from "react"
import { songsApi } from "@/lib/api"
import type { Song } from "@/lib/types"
import { CancionFilters } from "@/components/songs/SongFilters"
import { CancionTable } from "@/components/songs/SongTable"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import { EmptyState } from "@/components/shared/EmptyState"

export default function CancionesPage() {
  const [songs, setSongs] = useState<Song[]>([])
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    loadSongs()
  }, [])

  const loadSongs = async () => {
    try {
      setLoading(true)
      const data = await songsApi.getAll()
      setSongs(data)
      setFilteredSongs(data)
    } catch (error: any) {
      console.error("Error loading songs:", error)
      const message = error?.isNetworkError 
        ? error.message 
        : "No se pudieron cargar las canciones. Verifica que el backend esté corriendo."
      toast({
        title: "Error de conexión",
        description: message,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await songsApi.delete(id)
      toast({
        title: "Éxito",
        description: "Canción eliminada correctamente",
      })
      loadSongs()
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

  return (
    <div className="space-y-6">
      <Header
        title="Canciones"
        action={
          <Button onClick={() => router.push("/songs/new")}>
            <Plus className="h-4 w-4 mr-2" />
            Agregar Canción
          </Button>
        }
      />
      <CancionFilters songs={songs} onFilterChange={setFilteredSongs} />
      <CancionTable songs={filteredSongs} onDelete={handleDelete} />
    </div>
  )
}

