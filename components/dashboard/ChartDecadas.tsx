"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ChartDecadasProps {
  data: { decade: string; count: number }[]
}

export function ChartDecadas({ data }: ChartDecadasProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1)

  return (
    <Card className="p-6">
      <CardHeader className="p-0 pb-4">
        <CardTitle className="text-xl font-semibold text-gray-800">Canciones por Década</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.decade} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700">{item.decade}</span>
                <span className="text-gray-500">{item.count}</span>
              </div>
              <div className="h-3 bg-white/60 backdrop-blur-sm rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#7DD3C0] to-[#6BC6B8] rounded-full transition-all duration-500 shadow-sm"
                  style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

