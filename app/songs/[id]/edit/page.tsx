"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { songsApi } from "@/lib/api"
import type { Song } from "@/lib/types"
import { CancionForm } from "@/components/songs/SongForm"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"

export default function EditarCancionPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [song, setSong] = useState<Song | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      loadSong()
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

  const handleSubmit = async (updatedSong: Parameters<typeof songsApi.update>[1]) => {
    try {
      await songsApi.update(params.id as string, updatedSong)
      toast({
        title: "Éxito",
        description: "Canción actualizada correctamente",
      })
      router.push(`/songs/${params.id}`)
    } catch (error) {
      console.error("Error updating song:", error)
      toast({
        title: "Error",
        description: "No se pudo actualizar la canción",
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

  if (!song) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Canción no encontrada</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Header title="Editar Canción" showBack />
      <Card>
        <CardHeader>
          <CardTitle>Información de la Canción</CardTitle>
        </CardHeader>
        <CardContent>
          <CancionForm
            song={song}
            onSubmit={handleSubmit}
            onCancel={() => router.push(`/songs/${params.id}`)}
          />
        </CardContent>
      </Card>
    </div>
  )
}

