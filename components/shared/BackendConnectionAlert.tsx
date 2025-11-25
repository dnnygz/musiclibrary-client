"use client"

import { Server } from "lucide-react"
import { Card } from "@/components/ui/card"

interface BackendConnectionAlertProps {
  apiUrl?: string
}

export function BackendConnectionAlert({ apiUrl }: BackendConnectionAlertProps) {
  const url = apiUrl || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

  return (
    <Card className="border-2 border-red-200 bg-red-50/80 backdrop-blur-sm p-6">
      <div className="flex items-start gap-4">
        <div className="rounded-full bg-red-100 p-3">
          <Server className="h-6 w-6 text-red-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-red-900 mb-2">Backend no disponible</h3>
          <p className="text-sm text-red-700 mb-3">
            No se puede conectar al servidor backend. Asegúrate de que el servidor esté corriendo en:
          </p>
          <code className="block bg-white/60 px-3 py-2 rounded-lg text-sm font-mono text-red-800 border border-red-200">
            {url}
          </code>
          <p className="text-xs text-red-600 mt-3">
            Para iniciar el backend, ejecuta el servidor de la API en el puerto 3001.
          </p>
        </div>
      </div>
    </Card>
  )
}

