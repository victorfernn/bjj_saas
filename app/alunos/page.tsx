"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, MoreHorizontal, Mail, Phone, Calendar } from "lucide-react"

const beltColors: Record<string, string> = {
  branca: "bg-white text-black border border-border",
  azul: "bg-blue-600 text-white",
  roxa: "bg-purple-600 text-white",
  marrom: "bg-amber-800 text-white",
  preta: "bg-black text-white border border-white/20",
}

type Student = {
  id: number
  name: string
  email: string
  phone: string
  belt: string
  stripes: number
  joinDate: string
  status: string
  plan: string
}

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Lucas Silva",
    email: "lucas@email.com",
    phone: "(11) 99999-1111",
    belt: "azul",
    stripes: 3,
    joinDate: "2024-01-15",
    status: "ativo",
    plan: "Mensal",
  },
  {
    id: 2,
    name: "Marina Santos",
    email: "marina@email.com",
    phone: "(11) 99999-2222",
    belt: "branca",
    stripes: 4,
    joinDate: "2024-02-01",
    status: "ativo",
    plan: "Trimestral",
  },
  {
    id: 3,
    name: "Pedro Costa",
    email: "pedro@email.com",
    phone: "(11) 99999-3333",
    belt: "roxa",
    stripes: 1,
    joinDate: "2023-06-20",
    status: "ativo",
    plan: "Anual",
  },
  {
    id: 4,
    name: "Ana Oliveira",
    email: "ana@email.com",
    phone: "(11) 99999-4444",
    belt: "marrom",
    stripes: 2,
    joinDate: "2022-03-10",
    status: "ativo",
    plan: "Mensal",
  },
  {
    id: 5,
    name: "Carlos Mendes",
    email: "carlos@email.com",
    phone: "(11) 99999-5555",
    belt: "preta",
    stripes: 0,
    joinDate: "2019-08-05",
    status: "ativo",
    plan: "Vitalício",
  },
  {
    id: 6,
    name: "Fernanda Lima",
    email: "fernanda@email.com",
    phone: "(11) 99999-6666",
    belt: "branca",
    stripes: 2,
    joinDate: "2024-06-10",
    status: "inativo",
    plan: "Mensal",
  },
  {
    id: 7,
    name: "Rafael Souza",
    email: "rafael@email.com",
    phone: "(11) 99999-7777",
    belt: "azul",
    stripes: 1,
    joinDate: "2023-11-15",
    status: "ativo",
    plan: "Semestral",
  },
  {
    id: 8,
    name: "Juliana Ferreira",
    email: "juliana@email.com",
    phone: "(11) 99999-8888",
    belt: "roxa",
    stripes: 3,
    joinDate: "2021-04-20",
    status: "ativo",
    plan: "Anual",
  },
]

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

export default function AlunosPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterBelt, setFilterBelt] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    phone: "",
    belt: "branca",
    plan: "Mensal",
  })

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesBelt = filterBelt === "all" || student.belt === filterBelt
    return matchesSearch && matchesBelt
  })

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email) return

    const student: Student = {
      id: students.length + 1,
      ...newStudent,
      stripes: 0,
      joinDate: new Date().toISOString().split("T")[0],
      status: "ativo",
    }

    setStudents([...students, student])
    setNewStudent({
      name: "",
      email: "",
      phone: "",
      belt: "branca",
      plan: "Mensal",
    })
    setIsDialogOpen(false)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Alunos</h1>
            <p className="text-muted-foreground">
              Gerencie todos os alunos da sua academia
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Novo Aluno
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Cadastrar Novo Aluno</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input
                    id="name"
                    value={newStudent.name}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, name: e.target.value })
                    }
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newStudent.email}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, email: e.target.value })
                    }
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={newStudent.phone}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, phone: e.target.value })
                    }
                    className="bg-secondary border-border"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Faixa</Label>
                    <Select
                      value={newStudent.belt}
                      onValueChange={(value) =>
                        setNewStudent({ ...newStudent, belt: value })
                      }
                    >
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="branca">Branca</SelectItem>
                        <SelectItem value="azul">Azul</SelectItem>
                        <SelectItem value="roxa">Roxa</SelectItem>
                        <SelectItem value="marrom">Marrom</SelectItem>
                        <SelectItem value="preta">Preta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Plano</Label>
                    <Select
                      value={newStudent.plan}
                      onValueChange={(value) =>
                        setNewStudent({ ...newStudent, plan: value })
                      }
                    >
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mensal">Mensal</SelectItem>
                        <SelectItem value="Trimestral">Trimestral</SelectItem>
                        <SelectItem value="Semestral">Semestral</SelectItem>
                        <SelectItem value="Anual">Anual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button
                  onClick={handleAddStudent}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Cadastrar Aluno
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-card-foreground">Lista de Alunos</CardTitle>
              <div className="flex gap-2">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar alunos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-secondary border-border"
                  />
                </div>
                <Select value={filterBelt} onValueChange={setFilterBelt}>
                  <SelectTrigger className="w-32 bg-secondary border-border">
                    <SelectValue placeholder="Faixa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="branca">Branca</SelectItem>
                    <SelectItem value="azul">Azul</SelectItem>
                    <SelectItem value="roxa">Roxa</SelectItem>
                    <SelectItem value="marrom">Marrom</SelectItem>
                    <SelectItem value="preta">Preta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        {getInitials(student.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-card-foreground">{student.name}</p>
                        <Badge
                          variant={student.status === "ativo" ? "default" : "secondary"}
                          className={
                            student.status === "ativo"
                              ? "bg-primary/20 text-primary border-primary/30"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          {student.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {student.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {student.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(student.joinDate).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pl-16 sm:pl-0">
                    <Badge className={beltColors[student.belt]}>
                      {student.belt.charAt(0).toUpperCase() + student.belt.slice(1)}
                      {student.stripes > 0 && ` (${student.stripes}°)`}
                    </Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground">
                      {student.plan}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem>Promover Faixa</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Desativar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}

              {filteredStudents.length === 0 && (
                <div className="py-12 text-center text-muted-foreground">
                  Nenhum aluno encontrado
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
