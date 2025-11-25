import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  gradient?: "blue" | "green" | "purple" | "orange"
  className?: string
}

export function StatCard({
  title,
  value,
  icon: Icon,
  gradient = "blue",
  className,
}: StatCardProps) {
  const gradients = {
    blue: "from-[#5FB3EC] to-[#4A90E2]",
    green: "from-[#7DD3C0] to-[#6BC6B8]",
    purple: "from-purple-400 to-purple-600",
    orange: "from-orange-400 to-orange-600",
  }

  return (
    <Card className={cn("p-6 hover:shadow-aero-lg transition-all duration-300", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-0">
        <CardTitle className="text-sm font-medium text-gray-700">{title}</CardTitle>
        <div className={cn("h-12 w-12 rounded-full bg-gradient-to-br", gradients[gradient], "flex items-center justify-center shadow-md")}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </CardHeader>
      <CardContent className="p-0 pt-2">
        <div className="text-3xl font-bold text-[#4A90E2] drop-shadow-sm">{value}</div>
      </CardContent>
    </Card>
  )
}

