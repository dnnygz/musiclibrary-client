"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Eye, Pencil, Trash2 } from "lucide-react"
import type { Song } from "@/lib/types"
import { formatDuration } from "@/lib/utils"
import Link from "next/link"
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

interface CancionTableProps {
  songs: Song[]
  onDelete: (id: string) => void
}

export function CancionTable({ songs, onDelete }: CancionTableProps) {
  return (
    <div className="glass-card rounded-3xl overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">Imagen</TableHead>
            <TableHead>Título</TableHead>
            <TableHead>Artista</TableHead>
            <TableHead>Álbum</TableHead>
            <TableHead>Género</TableHead>
            <TableHead>Año</TableHead>
            <TableHead>Duración</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {songs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                No hay canciones disponibles
              </TableCell>
            </TableRow>
          ) : (
            songs.map((song) => (
              <TableRow key={song.id}>
                <TableCell>
                  {song.image_url ? (
                    <img
                      src={song.image_url}
                      alt={song.title}
                      className="h-12 w-12 rounded-xl object-cover shadow-aero"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center shadow-aero">
                      <span className="text-white text-xs font-bold">
                        {song.title.charAt(0)}
                      </span>
                    </div>
                  )}
                </TableCell>
                <TableCell className="font-medium">{song.title}</TableCell>
                <TableCell>{song.artist}</TableCell>
                <TableCell>{song.album || "-"}</TableCell>
                <TableCell>{song.genre || "-"}</TableCell>
                <TableCell>{song.year || "-"}</TableCell>
                <TableCell>{formatDuration(song.duration)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/songs/${song.id}`}>
                      <Button variant="ghost" size="icon" className="rounded-xl">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href={`/songs/${song.id}/edit`}>
                      <Button variant="ghost" size="icon" className="rounded-xl">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Link>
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
                            Esta acción no se puede deshacer. Se eliminará permanentemente la canción "{song.title}".
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(song.id)}>
                            Eliminar
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

