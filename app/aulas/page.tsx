"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Clock, Users, ChevronLeft, ChevronRight } from "lucide-react"

const classTypeColors: Record<string, string> = {
  fundamentos: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  avancado: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  kids: "bg-green-500/20 text-green-400 border-green-500/30",
  openmat: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  competicao: "bg-red-500/20 text-red-400 border-red-500/30",
  nogi: "bg-orange-500/20 text-orange-400 border-orange-500/30",
}

type ClassItem = {
  id: number
  name: string
  instructor: string
  time: string
  duration: string
  enrolled: number
  maxCapacity: number
  type: string
  day: number
}

const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]

const initialClasses: ClassItem[] = [
  // Segunda
  { id: 1, name: "Fundamentos", instructor: "Prof. Roberto", time: "06:00", duration: "1h", enrolled: 12, maxCapacity: 20, type: "fundamentos", day: 1 },
  { id: 2, name: "Kids", instructor: "Prof. Carla", time: "10:00", duration: "1h", enrolled: 15, maxCapacity: 20, type: "kids", day: 1 },
  { id: 3, name: "Avançado", instructor: "Prof. Anderson", time: "19:00", duration: "1h30", enrolled: 18, maxCapacity: 25, type: "avancado", day: 1 },
  { id: 4, name: "Competição", instructor: "Prof. Roberto", time: "20:30", duration: "2h", enrolled: 10, maxCapacity: 15, type: "competicao", day: 1 },
  // Terça
  { id: 5, name: "Fundamentos", instructor: "Prof. Roberto", time: "06:00", duration: "1h", enrolled: 10, maxCapacity: 20, type: "fundamentos", day: 2 },
  { id: 6, name: "No-Gi", instructor: "Prof. Anderson", time: "07:30", duration: "1h", enrolled: 8, maxCapacity: 15, type: "nogi", day: 2 },
  { id: 7, name: "Open Mat", instructor: "Livre", time: "12:00", duration: "2h", enrolled: 22, maxCapacity: 30, type: "openmat", day: 2 },
  { id: 8, name: "Avançado", instructor: "Prof. Roberto", time: "19:00", duration: "1h30", enrolled: 20, maxCapacity: 25, type: "avancado", day: 2 },
  // Quarta
  { id: 9, name: "Fundamentos", instructor: "Prof. Roberto", time: "06:00", duration: "1h", enrolled: 14, maxCapacity: 20, type: "fundamentos", day: 3 },
  { id: 10, name: "Kids", instructor: "Prof. Carla", time: "10:00", duration: "1h", enrolled: 18, maxCapacity: 20, type: "kids", day: 3 },
  { id: 11, name: "Avançado", instructor: "Prof. Anderson", time: "19:00", duration: "1h30", enrolled: 22, maxCapacity: 25, type: "avancado", day: 3 },
  // Quinta
  { id: 12, name: "Fundamentos", instructor: "Prof. Roberto", time: "06:00", duration: "1h", enrolled: 11, maxCapacity: 20, type: "fundamentos", day: 4 },
  { id: 13, name: "No-Gi", instructor: "Prof. Anderson", time: "07:30", duration: "1h", enrolled: 9, maxCapacity: 15, type: "nogi", day: 4 },
  { id: 14, name: "Avançado", instructor: "Prof. Roberto", time: "19:00", duration: "1h30", enrolled: 19, maxCapacity: 25, type: "avancado", day: 4 },
  { id: 15, name: "Competição", instructor: "Prof. Roberto", time: "20:30", duration: "2h", enrolled: 12, maxCapacity: 15, type: "competicao", day: 4 },
  // Sexta
  { id: 16, name: "Fundamentos", instructor: "Prof. Roberto", time: "06:00", duration: "1h", enrolled: 8, maxCapacity: 20, type: "fundamentos", day: 5 },
  { id: 17, name: "Kids", instructor: "Prof. Carla", time: "10:00", duration: "1h", enrolled: 16, maxCapacity: 20, type: "kids", day: 5 },
  { id: 18, name: "Open Mat", instructor: "Livre", time: "18:00", duration: "3h", enrolled: 28, maxCapacity: 40, type: "openmat", day: 5 },
  // Sábado
  { id: 19, name: "Fundamentos", instructor: "Prof. Roberto", time: "09:00", duration: "1h30", enrolled: 25, maxCapacity: 30, type: "fundamentos", day: 6 },
  { id: 20, name: "Open Mat", instructor: "Livre", time: "11:00", duration: "2h", enrolled: 35, maxCapacity: 40, type: "openmat", day: 6 },
]

export default function AulasPage() {
  const [classes, setClasses] = useState<ClassItem[]>(initialClasses)
  const [selectedDay, setSelectedDay] = useState<number>(1)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newClass, setNewClass] = useState({
    name: "",
    instructor: "",
    time: "",
    duration: "1h",
    type: "fundamentos",
    maxCapacity: 20,
  })

  const filteredClasses = classes
    .filter((c) => c.day === selectedDay)
    .sort((a, b) => a.time.localeCompare(b.time))

  const handleAddClass = () => {
    if (!newClass.name || !newClass.instructor || !newClass.time) return

    const classItem: ClassItem = {
      id: classes.length + 1,
      ...newClass,
      enrolled: 0,
      day: selectedDay,
    }

    setClasses([...classes, classItem])
    setNewClass({
      name: "",
      instructor: "",
      time: "",
      duration: "1h",
      type: "fundamentos",
      maxCapacity: 20,
    })
    setIsDialogOpen(false)
  }

  const getWeekDates = () => {
    const today = new Date()
    const currentDay = today.getDay()
    const dates = []
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() - currentDay + i)
      dates.push(date)
    }
    
    return dates
  }

  const weekDates = getWeekDates()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Aulas</h1>
            <p className="text-muted-foreground">
              Grade de horários e gerenciamento de aulas
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Nova Aula
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Adicionar Nova Aula</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="className">Nome da Aula</Label>
                  <Input
                    id="className"
                    value={newClass.name}
                    onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                    placeholder="Ex: Fundamentos, Avançado..."
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instructor">Instrutor</Label>
                  <Input
                    id="instructor"
                    value={newClass.instructor}
                    onChange={(e) => setNewClass({ ...newClass, instructor: e.target.value })}
                    placeholder="Ex: Prof. Roberto"
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="time">Horário</Label>
                    <Input
                      id="time"
                      type="time"
                      value={newClass.time}
                      onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Duração</Label>
                    <Select
                      value={newClass.duration}
                      onValueChange={(value) => setNewClass({ ...newClass, duration: value })}
                    >
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1h">1 hora</SelectItem>
                        <SelectItem value="1h30">1h 30min</SelectItem>
                        <SelectItem value="2h">2 horas</SelectItem>
                        <SelectItem value="3h">3 horas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Tipo</Label>
                    <Select
                      value={newClass.type}
                      onValueChange={(value) => setNewClass({ ...newClass, type: value })}
                    >
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fundamentos">Fundamentos</SelectItem>
                        <SelectItem value="avancado">Avançado</SelectItem>
                        <SelectItem value="kids">Kids</SelectItem>
                        <SelectItem value="nogi">No-Gi</SelectItem>
                        <SelectItem value="competicao">Competição</SelectItem>
                        <SelectItem value="openmat">Open Mat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Capacidade</Label>
                    <Input
                      id="capacity"
                      type="number"
                      value={newClass.maxCapacity}
                      onChange={(e) => setNewClass({ ...newClass, maxCapacity: parseInt(e.target.value) || 20 })}
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleAddClass}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Adicionar Aula
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-card-foreground">Grade Semanal</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground">Esta Semana</span>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {weekDays.map((day, index) => {
                const date = weekDates[index]
                const classCount = classes.filter((c) => c.day === index).length
                const isToday = new Date().getDay() === index
                
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(index)}
                    className={`flex flex-col items-center p-3 rounded-lg min-w-[80px] transition-colors ${
                      selectedDay === index
                        ? "bg-primary text-primary-foreground"
                        : isToday
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <span className="text-xs font-medium">{day}</span>
                    <span className="text-lg font-bold">{date.getDate()}</span>
                    <span className="text-xs opacity-70">{classCount} aulas</span>
                  </button>
                )
              })}
            </div>

            <div className="space-y-3">
              {filteredClasses.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  Nenhuma aula programada para este dia
                </div>
              ) : (
                filteredClasses.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center min-w-[60px]">
                        <span className="text-lg font-bold text-card-foreground">{classItem.time}</span>
                        <span className="text-xs text-muted-foreground">{classItem.duration}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-card-foreground">{classItem.name}</p>
                          <Badge variant="outline" className={classTypeColors[classItem.type]}>
                            {classItem.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{classItem.instructor}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pl-[76px] sm:pl-0">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-card-foreground">
                          {classItem.enrolled}/{classItem.maxCapacity}
                        </span>
                        <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{
                              width: `${(classItem.enrolled / classItem.maxCapacity) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="border-border bg-transparent">
                        Ver Lista
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">24</p>
                  <p className="text-sm text-muted-foreground">Aulas esta semana</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">342</p>
                  <p className="text-sm text-muted-foreground">Presenças esta semana</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">78%</p>
                  <p className="text-sm text-muted-foreground">Taxa de ocupação</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
