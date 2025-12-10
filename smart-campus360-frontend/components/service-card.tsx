import type React from "react"
import { Card } from "@/components/ui/card"

interface ServiceCardProps {
  title: string
  description: string
  children: React.ReactNode
}

export function ServiceCard({ title, description, children }: ServiceCardProps) {
  return (
    <Card className="p-6 mb-6">
      <h2 className="text-2xl font-bold mb-2 text-foreground">{title}</h2>
      <p className="text-muted-foreground mb-6">{description}</p>
      {children}
    </Card>
  )
}
