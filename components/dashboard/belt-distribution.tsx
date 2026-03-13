"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const beltData = [
  { belt: "Branca", count: 65, color: "bg-white border border-border" },
  { belt: "Azul", count: 45, color: "bg-blue-600" },
  { belt: "Roxa", count: 28, color: "bg-purple-600" },
  { belt: "Marrom", count: 12, color: "bg-amber-800" },
  { belt: "Preta", count: 6, color: "bg-black border border-white/20" },
]

const totalStudents = beltData.reduce((acc, b) => acc + b.count, 0)

export function BeltDistribution() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Distribuição de Faixas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {beltData.map((belt) => {
            const percentage = Math.round((belt.count / totalStudents) * 100)
            return (
              <div key={belt.belt} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-8 rounded ${belt.color}`} />
                    <span className="text-card-foreground">{belt.belt}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {belt.count} ({percentage}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${belt.color.includes("border") ? "bg-current" : belt.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total de Alunos</span>
            <span className="font-semibold text-card-foreground">{totalStudents}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
