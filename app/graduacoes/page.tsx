"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Award, ChevronUp, Calendar, Clock } from "lucide-react"

const beltColors: Record<string, string> = {
  branca: "bg-white text-black border border-border",
  azul: "bg-blue-600 text-white",
  roxa: "bg-purple-600 text-white",
  marrom: "bg-amber-800 text-white",
  preta: "bg-black text-white border border-white/20",
}

const beltOrder = ["branca", "azul", "roxa", "marrom", "preta"]

type GraduationCandidate = {
  id: number
  name: string
  currentBelt: string
  currentStripes: number
  monthsAtBelt: number
  attendance: number
  competitions: number
  recommended: boolean
}

const graduationCandidates: GraduationCandidate[] = [
  {
    id: 1,
    name: "Marina Santos",
    currentBelt: "branca",
    currentStripes: 4,
    monthsAtBelt: 18,
    attendance: 95,
    competitions: 3,
    recommended: true,
  },
  {
    id: 2,
    name: "Lucas Silva",
    currentBelt: "azul",
    currentStripes: 3,
    monthsAtBelt: 24,
    attendance: 88,
    competitions: 5,
    recommended: true,
  },
  {
    id: 3,
    name: "Rafael Souza",
    currentBelt: "azul",
    currentStripes: 1,
    monthsAtBelt: 8,
    attendance: 92,
    competitions: 2,
    recommended: false,
  },
  {
    id: 4,
    name: "Juliana Ferreira",
    currentBelt: "roxa",
    currentStripes: 3,
    monthsAtBelt: 30,
    attendance: 90,
    competitions: 8,
    recommended: true,
  },
]

type GraduationHistory = {
  id: number
  studentName: string
  fromBelt: string
  toBelt: string
  date: string
  promotedBy: string
}

const graduationHistory: GraduationHistory[] = [
  {
    id: 1,
    studentName: "Carlos Mendes",
    fromBelt: "marrom",
    toBelt: "preta",
    date: "2024-12-15",
    promotedBy: "Mestre João",
  },
  {
    id: 2,
    studentName: "Ana Oliveira",
    fromBelt: "roxa",
    toBelt: "marrom",
    date: "2024-11-20",
    promotedBy: "Prof. Roberto",
  },
  {
    id: 3,
    studentName: "Pedro Costa",
    fromBelt: "azul",
    toBelt: "roxa",
    date: "2024-10-05",
    promotedBy: "Prof. Roberto",
  },
  {
    id: 4,
    studentName: "Lucas Silva",
    fromBelt: "branca",
    toBelt: "azul",
    date: "2024-06-12",
    promotedBy: "Prof. Anderson",
  },
]

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

function getNextBelt(currentBelt: string) {
  const currentIndex = beltOrder.indexOf(currentBelt)
  if (currentIndex < beltOrder.length - 1) {
    return beltOrder[currentIndex + 1]
  }
  return currentBelt
}

export default function GraduacoesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<string>("")
  const [promotionType, setPromotionType] = useState<string>("stripe")

  const handlePromotion = () => {
    setIsDialogOpen(false)
    setSelectedStudent("")
    setPromotionType("stripe")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Graduações</h1>
            <p className="text-muted-foreground">
              Gerencie promoções de faixa e graus
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Nova Graduação
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Registrar Graduação</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Aluno</Label>
                  <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue placeholder="Selecione um aluno" />
                    </SelectTrigger>
                    <SelectContent>
                      {graduationCandidates.map((student) => (
                        <SelectItem key={student.id} value={student.id.toString()}>
                          {student.name} - {student.currentBelt.charAt(0).toUpperCase() + student.currentBelt.slice(1)} ({student.currentStripes} graus)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tipo de Promoção</Label>
                  <Select value={promotionType} onValueChange={setPromotionType}>
                    <SelectTrigger className="bg-secondary border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stripe">Adicionar Grau</SelectItem>
                      <SelectItem value="belt">Promover Faixa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handlePromotion}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={!selectedStudent}
                >
                  Confirmar Graduação
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {beltOrder.slice(0, 4).map((belt) => {
            const count = graduationCandidates.filter((s) => s.currentBelt === belt && s.recommended).length
            return (
              <Card key={belt} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded ${beltColors[belt]}`} />
                      <div>
                        <p className="text-sm font-medium text-card-foreground">
                          {belt.charAt(0).toUpperCase() + belt.slice(1)}
                        </p>
                        <p className="text-xs text-muted-foreground">para {getNextBelt(belt)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{count}</p>
                      <p className="text-xs text-muted-foreground">candidatos</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Tabs defaultValue="candidates" className="space-y-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="candidates">Candidatos</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="candidates">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Candidatos à Graduação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {graduationCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors lg:flex-row lg:items-center lg:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-muted text-muted-foreground">
                            {getInitials(candidate.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-card-foreground">{candidate.name}</p>
                            {candidate.recommended && (
                              <Badge className="bg-primary/20 text-primary border-primary/30">
                                Recomendado
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={beltColors[candidate.currentBelt]}>
                              {candidate.currentBelt.charAt(0).toUpperCase() + candidate.currentBelt.slice(1)}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {candidate.currentStripes} graus
                            </span>
                            <ChevronUp className="h-3 w-3 text-primary" />
                            <Badge className={beltColors[getNextBelt(candidate.currentBelt)]}>
                              {getNextBelt(candidate.currentBelt).charAt(0).toUpperCase() + getNextBelt(candidate.currentBelt).slice(1)}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-6 text-sm pl-16 lg:pl-0">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-muted-foreground">Tempo na faixa</p>
                            <p className="font-medium text-card-foreground">{candidate.monthsAtBelt} meses</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-muted-foreground">Frequência</p>
                            <p className="font-medium text-card-foreground">{candidate.attendance}%</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-muted-foreground">Competições</p>
                            <p className="font-medium text-card-foreground">{candidate.competitions}</p>
                          </div>
                        </div>
                      </div>

                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 ml-16 lg:ml-0 w-fit"
                        onClick={() => {
                          setSelectedStudent(candidate.id.toString())
                          setIsDialogOpen(true)
                        }}
                      >
                        Promover
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Histórico de Graduações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {graduationHistory.map((graduation) => (
                    <div
                      key={graduation.id}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                            {getInitials(graduation.studentName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-card-foreground">{graduation.studentName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={beltColors[graduation.fromBelt]}>
                              {graduation.fromBelt.charAt(0).toUpperCase() + graduation.fromBelt.slice(1)}
                            </Badge>
                            <ChevronUp className="h-3 w-3 text-primary" />
                            <Badge className={beltColors[graduation.toBelt]}>
                              {graduation.toBelt.charAt(0).toUpperCase() + graduation.toBelt.slice(1)}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground pl-14 sm:pl-0 sm:text-right">
                        <p>{new Date(graduation.date).toLocaleDateString("pt-BR")}</p>
                        <p>por {graduation.promotedBy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
