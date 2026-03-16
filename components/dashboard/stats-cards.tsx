"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Award, Calendar, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Total de Alunos",
    value: "156",
    change: "+12%",
    changeType: "positive",
    icon: Users,
  },
  {
    title: "Graduações Este Mês",
    value: "8",
    change: "+3",
    changeType: "positive",
    icon: Award,
  },
  {
    title: "Aulas Esta Semana",
    value: "24",
    change: "4 hoje",
    changeType: "neutral",
    icon: Calendar,
  },
  {
    title: "Taxa de Retenção",
    value: "94%",
    change: "+2%",
    changeType: "positive",
    icon: TrendingUp,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <p className="text-xs text-primary">
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
