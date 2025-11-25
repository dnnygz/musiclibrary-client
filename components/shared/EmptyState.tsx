import { Music, Inbox } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Card className={cn("text-center", className)}>
      <CardContent className="flex flex-col items-center justify-center py-12">
        {icon || <Inbox className="h-16 w-16 text-sky-300 mb-4" />}
        <h3 className="text-xl font-semibold text-gray-700 mb-2">{title}</h3>
        {description && (
          <p className="text-sm text-gray-500 mb-4 max-w-md">{description}</p>
        )}
        {action}
      </CardContent>
    </Card>
  )
}

