"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Music,
  ListMusic,
  Sparkles,
  Users,
  Home,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Songs", href: "/songs", icon: Music },
  { name: "Playlists", href: "/playlists", icon: ListMusic },
  { name: "Discover", href: "/discover", icon: Sparkles },
  { name: "Artists", href: "/artists", icon: Users },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="h-screen w-64 p-6 fixed left-0 top-0 z-40" style={{
      background: 'rgba(255, 255, 255, 0.25)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(255, 255, 255, 0.3)'
    }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#4A90E2] mb-1 drop-shadow-sm">MusicLibrary</h1>
        <p className="text-sm text-gray-600">Tu colección musical</p>
      </div>
      <nav className="space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden",
                isActive
                  ? "btn-glossy !px-4 !py-3 !h-auto"
                  : "text-gray-700 hover:bg-white/30"
              )}
            >
              {!isActive && (
                <div className="h-8 w-8 rounded-full bg-[#5FB3EC]/30 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-[#4A90E2]" />
                </div>
              )}
              {isActive && (
                <>
                  <item.icon className="h-5 w-5 relative z-10 drop-shadow-sm" />
                </>
              )}
              <span className={cn("font-medium relative z-10", isActive && "drop-shadow-sm")}>{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

