"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Song } from "@/lib/types"
import { parseDuration } from "@/lib/utils"

interface CancionFormProps {
  song?: Song
  onSubmit: (song: Omit<Song, "id" | "created_at">) => Promise<void>
  onCancel: () => void
}

const genres = [
  "Rock",
  "Pop",
  "Jazz",
  "Hip Hop",
  "R&B",
  "Country",
  "Electronic",
  "Classical",
  "Reggae",
  "Blues",
  "Metal",
  "Folk",
  "Latin",
  "Indie",
  "Alternative",
]

export function CancionForm({ song, onSubmit, onCancel }: CancionFormProps) {
  const [title, setTitle] = useState("")
  const [artist, setArtist] = useState("")
  const [album, setAlbum] = useState("")
  const [genre, setGenre] = useState<string | undefined>(undefined)
  const [year, setYear] = useState("")
  const [minutes, setMinutes] = useState("0")
  const [seconds, setSeconds] = useState("0")
  const [imageUrl, setImageUrl] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (song) {
      setTitle(song.title)
      setArtist(song.artist)
      setAlbum(song.album || "")
      setGenre(song.genre || undefined)
      setYear(song.year?.toString() || "")
      const mins = Math.floor(song.duration / 60)
      const secs = song.duration % 60
      setMinutes(mins.toString())
      setSeconds(secs.toString())
      setImageUrl(song.image_url || "")
    }
  }, [song])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validación manual con mensajes
    if (!title.trim()) {
      alert("Por favor ingresa el título de la canción")
      return
    }

    if (!artist.trim()) {
      alert("Por favor ingresa el artista de la canción")
      return
    }

    const mins = parseInt(minutes) || 0
    const secs = parseInt(seconds) || 0
    
    if (mins === 0 && secs === 0) {
      alert("Por favor ingresa la duración de la canción")
      return
    }

    setLoading(true)
    try {
      const duration = parseDuration(mins, secs)
      await onSubmit({
        title,
        artist,
        album: album || undefined,
        genre: genre || undefined,
        year: year ? parseInt(year) : undefined,
        duration,
        image_url: imageUrl || undefined,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">
            Título <span className="text-red-500">*</span>
          </Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Nombre de la canción"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="artist">
            Artista <span className="text-red-500">*</span>
          </Label>
          <Input
            id="artist"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            placeholder="Nombre del artista"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="album">Álbum</Label>
          <Input
            id="album"
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
            placeholder="Nombre del álbum"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="genre">Género</Label>
          <Select value={genre} onValueChange={(value) => setGenre(value === "none" ? undefined : value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar género" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Sin género</SelectItem>
              {genres.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Año</Label>
          <Input
            id="year"
            type="number"
            min="1900"
            max={new Date().getFullYear()}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="Año de lanzamiento"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="duration">
            Duración <span className="text-red-500">*</span>
          </Label>
          <div className="flex gap-2">
            <Input
              id="duration"
              type="number"
              min="0"
              placeholder="Minutos"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="flex-1"
            />
            <Input
              type="number"
              min="0"
              max="59"
              placeholder="Segundos"
              value={seconds}
              onChange={(e) => setSeconds(e.target.value)}
              className="flex-1"
            />
          </div>
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="imageUrl">URL de Imagen</Label>
          <Input
            id="imageUrl"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/imagen.jpg"
          />
        </div>
      </div>
      <div className="flex gap-4 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Guardando..." : song ? "Actualizar" : "Guardar"}
        </Button>
      </div>
    </form>
  )
}