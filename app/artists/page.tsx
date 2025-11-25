"use client"

import { useEffect, useState } from "react"
import { artistsApi } from "@/lib/api"
import type { Artist } from "@/lib/types"
import { Header } from "@/components/layout/Header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Music } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import { EmptyState } from "@/components/shared/EmptyState"
import Link from "next/link"

export default function ArtistasPage() {
  const [artists, setArtists] = useState<Artist[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    loadArtists()
  }, [])

  const loadArtists = async () => {
    try {
      setLoading(true)
      const data = await artistsApi.getAll()
      setArtists(data)
    } catch (error) {
      console.error("Error loading artists:", error)
      toast({
        title: "Error",
        description: "No se pudieron cargar los artistas",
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
      <Header title="Artistas" />
      {artists.length === 0 ? (
        <EmptyState
          title="No hay artistas"
          description="Agrega canciones para ver los artistas aquí"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {artists.map((artist) => (
            <Link key={artist.name} href={`/artists/${encodeURIComponent(artist.name)}`}>
              <Card className="hover:shadow-aero-lg transition-all duration-300 cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center shadow-aero">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-700 line-clamp-1">
                        {artist.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {artist.total_songs} {artist.total_songs === 1 ? "canción" : "canciones"}
                      </p>
                    </div>
                  </div>
                  {artist.genres && artist.genres.length > 0 && (
                    <div className="flex gap-1 flex-wrap">
                      {artist.genres.slice(0, 3).map((genre) => (
                        <Badge key={genre} variant="secondary" className="text-xs">
                          {genre}
                        </Badge>
                      ))}
                      {artist.genres.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{artist.genres.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

