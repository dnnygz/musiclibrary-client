"use client"

import { useState } from "react"
import { songsApi } from "@/lib/api"
import { CancionForm } from "@/components/songs/SongForm"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

export default function NuevaCancionPage() {
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (song: Parameters<typeof songsApi.create>[0]) => {
    try {
      await songsApi.create(song)
      toast({
        title: "Éxito",
        description: "Canción creada correctamente",
      })
      router.push("/songs")
    } catch (error) {
      console.error("Error creating song:", error)
      toast({
        title: "Error",
        description: "No se pudo crear la canción",
        variant: "destructive",
      })
      throw error
    }
  }

  return (
    <div className="space-y-6">
      <Header title="Nueva Canción" showBack />
      <Card>
        <CardHeader>
          <CardTitle>Información de la Canción</CardTitle>
        </CardHeader>
        <CardContent>
          <CancionForm
            onSubmit={handleSubmit}
            onCancel={() => router.push("/songs")}
          />
        </CardContent>
      </Card>
    </div>
  )
}

