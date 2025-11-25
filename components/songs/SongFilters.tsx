"use client"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import type { Song } from "@/lib/types"
import { useState, useEffect } from "react"
import { debounce } from "@/lib/utils"

interface CancionFiltersProps {
  songs: Song[]
  onFilterChange: (filtered: Song[]) => void
}

export function CancionFilters({ songs, onFilterChange }: CancionFiltersProps) {
  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState<string>("all")
  const [artist, setArtist] = useState<string>("all")
  const [yearFrom, setYearFrom] = useState("")
  const [yearTo, setYearTo] = useState("")

  const genres = Array.from(new Set(songs.map((s) => s.genre).filter(Boolean)))
  const artists = Array.from(new Set(songs.map((s) => s.artist).filter(Boolean)))

  const debouncedFilter = debounce(() => {
    let filtered = [...songs]

    if (search) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(
        (s) =>
          s.title.toLowerCase().includes(searchLower) ||
          s.artist.toLowerCase().includes(searchLower) ||
          s.album?.toLowerCase().includes(searchLower)
      )
    }

    if (genre !== "all") {
      filtered = filtered.filter((s) => s.genre === genre)
    }

    if (artist !== "all") {
      filtered = filtered.filter((s) => s.artist === artist)
    }

    if (yearFrom) {
      const from = parseInt(yearFrom)
      filtered = filtered.filter((s) => s.year && s.year >= from)
    }

    if (yearTo) {
      const to = parseInt(yearTo)
      filtered = filtered.filter((s) => s.year && s.year <= to)
    }

    onFilterChange(filtered)
  }, 300)

  useEffect(() => {
    debouncedFilter()
  }, [search, genre, artist, yearFrom, yearTo, songs])

  return (
    <div className="glass-card p-6 mb-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Buscar</Label>
          <Input
            placeholder="Título, artista, álbum..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label>Género</Label>
          <Select value={genre} onValueChange={setGenre}>
            <SelectTrigger>
              <SelectValue placeholder="Todos los géneros" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los géneros</SelectItem>
              {genres.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Artista</Label>
          <Select value={artist} onValueChange={setArtist}>
            <SelectTrigger>
              <SelectValue placeholder="Todos los artistas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los artistas</SelectItem>
              {artists.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Año</Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Desde"
              value={yearFrom}
              onChange={(e) => setYearFrom(e.target.value)}
              className="flex-1"
            />
            <Input
              type="number"
              placeholder="Hasta"
              value={yearTo}
              onChange={(e) => setYearTo(e.target.value)}
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

