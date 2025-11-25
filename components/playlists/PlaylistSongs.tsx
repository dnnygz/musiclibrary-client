"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Music } from "lucide-react"
import type { Song } from "@/lib/types"
import { formatDuration } from "@/lib/utils"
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

interface PlaylistCancionesProps {
  songs: Song[]
  onRemove: (songId: string) => void
}

export function PlaylistCanciones({ songs, onRemove }: PlaylistCancionesProps) {
  if (songs.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <Music className="h-16 w-16 text-sky-300 mx-auto mb-4" />
            <p className="text-gray-500">No hay canciones en esta playlist</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Canciones ({songs.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {songs.map((song, index) => (
            <div
              key={song.id}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/60 backdrop-blur-sm transition-all duration-300"
            >
              <span className="text-sm font-medium text-gray-500 w-8">
                {index + 1}
              </span>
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
                  {song.artist} {song.album && `• ${song.album}`}
                </p>
              </div>
              <div className="text-sm text-gray-500">
                {formatDuration(song.duration)}
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-xl text-red-500 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Eliminar canción?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Se eliminará "{song.title}" de esta playlist.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onRemove(song.id)}>
                      Eliminar
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

