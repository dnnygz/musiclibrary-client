"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { artistsApi } from "@/lib/api"
import type { ArtistDetail, Song } from "@/lib/types"
import { Header } from "@/components/layout/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import { formatDuration } from "@/lib/utils"
import Link from "next/link"
import { Music } from "lucide-react"

export default function ArtistaDetailPage() {
  const params = useParams()
  const { toast } = useToast()
  const [artistDetail, setArtistDetail] = useState<ArtistDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.name) {
      loadArtist()
    }
  }, [params.name])

  const loadArtist = async () => {
    try {
      setLoading(true)
      const name = decodeURIComponent(params.name as string)
      const data = await artistsApi.getByName(name)
      console.log("Artist data received:", data)
      setArtistDetail(data)
    } catch (error: any) {
      console.error("Error loading artist:", error)
      console.error("Error details:", error.response?.data || error.message)
      toast({
        title: "Error",
        description: error.response?.data?.message || error.message || "No se pudo cargar el artista",
        variant: "destructive",
      })
      setArtistDetail(null)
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

  if (!artistDetail) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Artista no encontrado</p>
      </div>
    )
  }

  const albums = Array.from(new Set(artistDetail.songs.map((s) => s.album).filter(Boolean)))
  const years = artistDetail.songs.map((s) => s.year).filter(Boolean) as number[]
  const yearsActive = years.length > 0
    ? { start: Math.min(...years), end: Math.max(...years) }
    : undefined

  return (
    <div className="space-y-6">
      <Header title={artistDetail.artist} showBack />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-sky-600">{artistDetail.songs.length}</p>
              <p className="text-sm text-gray-500 mt-1">Canciones</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-sky-600">{albums.length}</p>
              <p className="text-sm text-gray-500 mt-1">Álbumes</p>
            </div>
          </CardContent>
        </Card>
        {yearsActive && (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-sky-600">
                  {yearsActive.start === yearsActive.end
                    ? yearsActive.start
                    : `${yearsActive.start}-${yearsActive.end}`}
                </p>
                <p className="text-sm text-gray-500 mt-1">Años activos</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Songs */}
      <Card>
        <CardHeader>
          <CardTitle>Todas las Canciones</CardTitle>
        </CardHeader>
        <CardContent>
          {artistDetail.songs.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No hay canciones</p>
          ) : (
            <div className="space-y-2">
              {artistDetail.songs.map((song) => (
                <Link
                  key={song.id}
                  href={`/songs/${song.id}`}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/60 backdrop-blur-sm transition-all duration-300"
                >
                  {song.image_url ? (
                    <img
                      src={song.image_url}
                      alt={song.title}
                      className="h-12 w-12 rounded-xl object-cover shadow-aero"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center shadow-aero">
                      <Music className="h-6 w-6 text-white" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-700">{song.title}</h4>
                    <p className="text-sm text-gray-500">
                      {song.album && `${song.album} • `}
                      {song.year && `${song.year} • `}
                      {song.genre}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {formatDuration(song.duration)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

