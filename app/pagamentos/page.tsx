"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Search,
  Download,
  Calendar,
} from "lucide-react"

type Payment = {
  id: number
  studentName: string
  plan: string
  amount: number
  dueDate: string
  status: "paid" | "pending" | "overdue"
  paidAt?: string
}

const payments: Payment[] = [
  { id: 1, studentName: "Lucas Silva", plan: "Mensal", amount: 180, dueDate: "2026-02-05", status: "pending" },
  { id: 2, studentName: "Marina Santos", plan: "Trimestral", amount: 480, dueDate: "2026-02-01", status: "paid", paidAt: "2026-01-30" },
  { id: 3, studentName: "Pedro Costa", plan: "Anual", amount: 1800, dueDate: "2026-03-20", status: "paid", paidAt: "2026-01-15" },
  { id: 4, studentName: "Ana Oliveira", plan: "Mensal", amount: 180, dueDate: "2026-01-10", status: "overdue" },
  { id: 5, studentName: "Rafael Souza", plan: "Semestral", amount: 900, dueDate: "2026-02-15", status: "pending" },
  { id: 6, studentName: "Juliana Ferreira", plan: "Anual", amount: 1800, dueDate: "2026-04-20", status: "paid", paidAt: "2026-01-05" },
  { id: 7, studentName: "Carlos Mendes", plan: "Vitalício", amount: 0, dueDate: "-", status: "paid" },
  { id: 8, studentName: "Fernanda Lima", plan: "Mensal", amount: 180, dueDate: "2026-01-25", status: "overdue" },
]

const statusConfig = {
  paid: { label: "Pago", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  pending: { label: "Pendente", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  overdue: { label: "Atrasado", color: "bg-red-500/20 text-red-400 border-red-500/30" },
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

export default function PagamentosPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch = payment.studentName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || payment.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const totalReceived = payments
    .filter((p) => p.status === "paid")
    .reduce((acc, p) => acc + p.amount, 0)

  const totalPending = payments
    .filter((p) => p.status === "pending")
    .reduce((acc, p) => acc + p.amount, 0)

  const totalOverdue = payments
    .filter((p) => p.status === "overdue")
    .reduce((acc, p) => acc + p.amount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pagamentos</h1>
            <p className="text-muted-foreground">
              Controle financeiro e cobranças
            </p>
          </div>
          <Button variant="outline" className="border-border bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Exportar Relatório
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">
                    R$ {totalReceived.toLocaleString("pt-BR")}
                  </p>
                  <p className="text-sm text-muted-foreground">Recebido este mês</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">
                    R$ {totalPending.toLocaleString("pt-BR")}
                  </p>
                  <p className="text-sm text-muted-foreground">A receber</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <AlertCircle className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">
                    R$ {totalOverdue.toLocaleString("pt-BR")}
                  </p>
                  <p className="text-sm text-muted-foreground">Em atraso</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">92%</p>
                  <p className="text-sm text-muted-foreground">Taxa de adimplência</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="bg-secondary">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="pending">Pendentes</TabsTrigger>
              <TabsTrigger value="overdue">Atrasados</TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar aluno..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-secondary border-border"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32 bg-secondary border-border">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="paid">Pagos</SelectItem>
                  <SelectItem value="pending">Pendentes</SelectItem>
                  <SelectItem value="overdue">Atrasados</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="all" className="mt-0">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Histórico de Pagamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredPayments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                            {getInitials(payment.studentName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-card-foreground">{payment.studentName}</p>
                          <p className="text-sm text-muted-foreground">{payment.plan}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pl-14 sm:pl-0">
                        <div className="text-right">
                          <p className="font-semibold text-card-foreground">
                            {payment.amount > 0 ? `R$ ${payment.amount.toLocaleString("pt-BR")}` : "Isento"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {payment.dueDate !== "-" 
                              ? `Venc.: ${new Date(payment.dueDate).toLocaleDateString("pt-BR")}`
                              : "Vitalício"}
                          </p>
                        </div>
                        <Badge variant="outline" className={statusConfig[payment.status].color}>
                          {statusConfig[payment.status].label}
                        </Badge>
                        {payment.status === "pending" && (
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            Marcar Pago
                          </Button>
                        )}
                        {payment.status === "overdue" && (
                          <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10 bg-transparent">
                            Enviar Lembrete
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="mt-0">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Pagamentos Pendentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {payments.filter(p => p.status === "pending").map((payment) => (
                    <div
                      key={payment.id}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                            {getInitials(payment.studentName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-card-foreground">{payment.studentName}</p>
                          <p className="text-sm text-muted-foreground">{payment.plan}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 pl-14 sm:pl-0">
                        <div className="text-right">
                          <p className="font-semibold text-card-foreground">
                            R$ {payment.amount.toLocaleString("pt-BR")}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Venc.: {new Date(payment.dueDate).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Confirmar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="overdue" className="mt-0">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Pagamentos Atrasados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {payments.filter(p => p.status === "overdue").map((payment) => (
                    <div
                      key={payment.id}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-red-500/5 border border-red-500/20 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-red-500/20 text-red-400 text-sm">
                            {getInitials(payment.studentName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-card-foreground">{payment.studentName}</p>
                          <p className="text-sm text-red-400">
                            {Math.ceil((new Date().getTime() - new Date(payment.dueDate).getTime()) / (1000 * 60 * 60 * 24))} dias em atraso
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 pl-14 sm:pl-0">
                        <div className="text-right">
                          <p className="font-semibold text-card-foreground">
                            R$ {payment.amount.toLocaleString("pt-BR")}
                          </p>
                        </div>
                        <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10 bg-transparent">
                          <AlertCircle className="mr-1 h-3 w-3" />
                          Notificar
                        </Button>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          Receber
                        </Button>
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
