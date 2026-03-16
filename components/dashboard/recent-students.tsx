"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const beltColors: Record<string, string> = {
  branca: "bg-white text-black border border-border",
  azul: "bg-blue-600 text-white",
  roxa: "bg-purple-600 text-white",
  marrom: "bg-amber-800 text-white",
  preta: "bg-black text-white border border-white/20",
}

const recentStudents = [
  {
    id: 1,
    name: "Lucas Silva",
    email: "lucas@email.com",
    belt: "azul",
    stripes: 3,
    joinDate: "2024-01-15",
    status: "ativo",
  },
  {
    id: 2,
    name: "Marina Santos",
    email: "marina@email.com",
    belt: "branca",
    stripes: 4,
    joinDate: "2024-02-01",
    status: "ativo",
  },
  {
    id: 3,
    name: "Pedro Costa",
    email: "pedro@email.com",
    belt: "roxa",
    stripes: 1,
    joinDate: "2023-06-20",
    status: "ativo",
  },
  {
    id: 4,
    name: "Ana Oliveira",
    email: "ana@email.com",
    belt: "marrom",
    stripes: 2,
    joinDate: "2022-03-10",
    status: "ativo",
  },
  {
    id: 5,
    name: "Carlos Mendes",
    email: "carlos@email.com",
    belt: "preta",
    stripes: 0,
    joinDate: "2019-08-05",
    status: "ativo",
  },
]

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

export function RecentStudents() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Alunos Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentStudents.map((student) => (
            <div
              key={student.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                    {getInitials(student.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-card-foreground">{student.name}</p>
                  <p className="text-xs text-muted-foreground">{student.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className={beltColors[student.belt]}>
                  {student.belt.charAt(0).toUpperCase() + student.belt.slice(1)}
                  {student.stripes > 0 && ` (${student.stripes} graus)`}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
