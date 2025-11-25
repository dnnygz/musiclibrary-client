import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Sidebar } from "@/components/layout/Sidebar"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MusicLibrary - Gestión de Biblioteca Musical",
  description: "Sistema de gestión de biblioteca musical con IA",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="flex min-h-screen relative">
          <Sidebar />
          <main className="flex-1 ml-64 p-8 relative z-10">
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  )
}

