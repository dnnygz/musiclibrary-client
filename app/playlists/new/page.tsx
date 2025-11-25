"use client"

import { useState } from "react"
import { playlistsApi } from "@/lib/api"
import { PlaylistForm } from "@/components/playlists/PlaylistForm"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

export default function NuevaPlaylistPage() {
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (playlist: Parameters<typeof playlistsApi.create>[0]) => {
    try {
      const created = await playlistsApi.create(playlist)
      toast({
        title: "Éxito",
        description: "Playlist creada correctamente",
      })
      router.push(`/playlists/${created.id}`)
    } catch (error) {
      console.error("Error creating playlist:", error)
      toast({
        title: "Error",
        description: "No se pudo crear la playlist",
        variant: "destructive",
      })
      throw error
    }
  }

  return (
    <div className="space-y-6">
      <Header title="Nueva Playlist" showBack />
      <Card>
        <CardHeader>
          <CardTitle>Información de la Playlist</CardTitle>
        </CardHeader>
        <CardContent>
          <PlaylistForm
            onSubmit={handleSubmit}
            onCancel={() => router.push("/playlists")}
          />
        </CardContent>
      </Card>
    </div>
  )
}

