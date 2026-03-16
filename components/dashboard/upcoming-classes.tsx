"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users } from "lucide-react"

const upcomingClasses = [
  {
    id: 1,
    name: "Fundamentos",
    instructor: "Prof. Roberto",
    time: "06:00",
    duration: "1h",
    enrolled: 12,
    maxCapacity: 20,
    type: "fundamentos",
  },
  {
    id: 2,
    name: "Avançado - No-Gi",
    instructor: "Prof. Anderson",
    time: "07:30",
    duration: "1h30",
    enrolled: 8,
    maxCapacity: 15,
    type: "avancado",
  },
  {
    id: 3,
    name: "Kids (7-12 anos)",
    instructor: "Prof. Carla",
    time: "10:00",
    duration: "1h",
    enrolled: 18,
    maxCapacity: 20,
    type: "kids",
  },
  {
    id: 4,
    name: "Open Mat",
    instructor: "Livre",
    time: "12:00",
    duration: "2h",
    enrolled: 25,
    maxCapacity: 30,
    type: "openmat",
  },
  {
    id: 5,
    name: "Competição",
    instructor: "Prof. Roberto",
    time: "19:00",
    duration: "2h",
    enrolled: 10,
    maxCapacity: 15,
    type: "competicao",
  },
]

const classTypeColors: Record<string, string> = {
  fundamentos: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  avancado: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  kids: "bg-green-500/20 text-green-400 border-green-500/30",
  openmat: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  competicao: "bg-red-500/20 text-red-400 border-red-500/30",
}

export function UpcomingClasses() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Aulas de Hoje</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingClasses.map((classItem) => (
            <div
              key={classItem.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-card-foreground">{classItem.name}</p>
                  <Badge variant="outline" className={classTypeColors[classItem.type]}>
                    {classItem.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{classItem.instructor}</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{classItem.time}</span>
                  <span className="text-muted-foreground/50">({classItem.duration})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span>
                    {classItem.enrolled}/{classItem.maxCapacity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
