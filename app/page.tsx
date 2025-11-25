"use client"

import { useEffect, useState } from "react"
import { statsApi } from "@/lib/api"
import type { DashboardStats } from "@/lib/types"
import { StatCard } from "@/components/dashboard/StatCard"
import { ChartGeneros } from "@/components/dashboard/ChartGeneros"
import { ChartDecadas } from "@/components/dashboard/ChartDecadas"
import { Music, ListMusic, Tag, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/shared/LoadingSpinner"
import { EmptyState } from "@/components/shared/EmptyState"
import { BackendConnectionAlert } from "@/components/shared/BackendConnectionAlert"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { formatDuration } from "@/lib/utils"

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [backendError, setBackendError] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)
      const data = await statsApi.getDashboard()
      setStats(data)
    } catch (error: any) {
      console.error("Error loading stats:", error)
      if (error?.isNetworkError) {
        setBackendError(true)
      }
      const message = error?.isNetworkError 
        ? error.message 
        : "No se pudieron cargar las estadísticas. Verifica que el backend esté corriendo."
      toast({
        title: "Error de conexión",
        description: message,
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

  if (!stats) {
    return (
      <EmptyState
        title="No hay datos disponibles"
        description="No se pudieron cargar las estadísticas del dashboard"
      />
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-[#4A90E2] mb-2 drop-shadow-sm">Dashboard</h1>
          <p className="text-gray-700">Bienvenido a tu biblioteca musical</p>
        </div>
        <div className="hidden lg:block w-24 h-24 rounded-xl overflow-hidden shadow-lg">
          <img 
            src="https://i.pinimg.com/1200x/aa/ea/f8/aaeaf816afd8b23d43572fd2797b87ff.jpg" 
            alt="Icon" 
            className="w-full h-full object-cover" 
          />
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white/50"></div>
            </div>
          </div>
        </div>
      </div>

      {backendError && (
        <BackendConnectionAlert />
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total de Canciones"
          value={stats.total_songs}
          icon={Music}
          gradient="blue"
        />
        <StatCard
          title="Total de Playlists"
          value={stats.total_playlists}
          icon={ListMusic}
          gradient="green"
        />
        <StatCard
          title="Géneros Únicos"
          value={stats.unique_genres}
          icon={Tag}
          gradient="purple"
        />
        <StatCard
          title="Artistas Únicos"
          value={stats.unique_artists}
          icon={Users}
          gradient="orange"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartGeneros data={stats.songs_by_genre || []} />
        <ChartDecadas data={stats.songs_by_decade || []} />
      </div>

      {/* Recent Playlists */}
      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-xl font-semibold text-gray-800">Últimas Playlists Creadas</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {!stats.recent_playlists || stats.recent_playlists.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay playlists recientes</p>
          ) : (
            <div className="space-y-3">
              {stats.recent_playlists.slice(0, 5).map((playlist) => (
                <Link
                  key={playlist.id}
                  href={`/playlists/${playlist.id}`}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/60 backdrop-blur-sm transition-all duration-300"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center shadow-aero">
                    <ListMusic className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-700">{playlist.name}</h3>
                    <p className="text-sm text-gray-500">
                      {playlist.tags && playlist.tags.length > 0 ? playlist.tags.join(", ") : "Sin tags"}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    Ver
                  </Button>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Songs */}
      <Card className="p-6">
        <CardHeader className="p-0 pb-4">
          <CardTitle className="text-xl font-semibold text-gray-800">Últimas Canciones Agregadas</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {!stats.recent_songs || stats.recent_songs.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay canciones recientes</p>
          ) : (
            <div className="space-y-3">
              {stats.recent_songs.slice(0, 10).map((song) => (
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
                    <h3 className="font-semibold text-gray-700">{song.title}</h3>
                    <p className="text-sm text-gray-500">
                      {song.artist} {song.album && `• ${song.album}`}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {formatDuration(song.duration)}
                  </div>
                  <Button variant="ghost" size="sm">
                    Ver
                  </Button>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

