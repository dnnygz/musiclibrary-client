"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Playlist } from "@/lib/types"
import Link from "next/link"
import { ListMusic } from "lucide-react"

interface PlaylistCardProps {
  playlist: Playlist
}

export function PlaylistCard({ playlist }: PlaylistCardProps) {
  const songCount = playlist.total_songs ?? 0

  // Get first 4 song images for collage
  const songImages = playlist.songs?.slice(0, 4).map((s) => s.image_url).filter(Boolean) || []

  return (
    <Link href={`/playlists/${playlist.id}`}>
      <Card className="hover:shadow-aero-lg transition-all duration-300 cursor-pointer h-full">
        <CardContent className="p-0">
          {/* Image Collage */}
          <div className="h-48 bg-gradient-to-br from-sky-400 to-emerald-400 rounded-t-3xl relative overflow-hidden">
            {songImages.length > 0 ? (
              <div className="grid grid-cols-2 h-full">
                {songImages.slice(0, 4).map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ))}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <ListMusic className="h-16 w-16 text-white/60" />
              </div>
            )}
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-700 mb-2 line-clamp-1">
              {playlist.name}
            </h3>
            {playlist.description && (
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {playlist.description}
              </p>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">
                  {songCount} {songCount === 1 ? "canción" : "canciones"}
                </span>
              </div>
              {playlist.tags.length > 0 && (
                <div className="flex gap-1 flex-wrap">
                  {playlist.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {playlist.tags.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{playlist.tags.length - 2}
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
