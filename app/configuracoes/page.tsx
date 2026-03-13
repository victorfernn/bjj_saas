"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Building, CreditCard, Bell, Users, Save } from "lucide-react"

export default function ConfiguracoesPage() {
  const [academyName, setAcademyName] = useState("Academia Central BJJ")
  const [email, setEmail] = useState("contato@academiacentral.com.br")
  const [phone, setPhone] = useState("(11) 99999-0000")
  const [address, setAddress] = useState("Rua das Artes Marciais, 123 - São Paulo, SP")
  const [notifications, setNotifications] = useState({
    newStudent: true,
    paymentReminder: true,
    classReminder: false,
    graduationAlert: true,
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground">
            Gerencie as configurações da sua academia
          </p>
        </div>

        <Tabs defaultValue="academy" className="space-y-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="academy" className="gap-2">
              <Building className="h-4 w-4" />
              <span className="hidden sm:inline">Academia</span>
            </TabsTrigger>
            <TabsTrigger value="plans" className="gap-2">
              <CreditCard className="h-4 w-4" />
              <span className="hidden sm:inline">Planos</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notificações</span>
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Equipe</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="academy">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Informações da Academia</CardTitle>
                <CardDescription>
                  Configure os dados básicos da sua academia
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="academyName">Nome da Academia</Label>
                    <Input
                      id="academyName"
                      value={academyName}
                      onChange={(e) => setAcademyName(e.target.value)}
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Fuso Horário</Label>
                    <Select defaultValue="america-sao_paulo">
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="america-sao_paulo">América/São Paulo (GMT-3)</SelectItem>
                        <SelectItem value="america-manaus">América/Manaus (GMT-4)</SelectItem>
                        <SelectItem value="america-fortaleza">América/Fortaleza (GMT-3)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Endereço</Label>
                  <Textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="bg-secondary border-border resize-none"
                    rows={2}
                  />
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Save className="mr-2 h-4 w-4" />
                  Salvar Alterações
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="plans">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Planos e Mensalidades</CardTitle>
                <CardDescription>
                  Configure os planos disponíveis para os alunos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Mensal", price: 180, description: "Pagamento mensal" },
                    { name: "Trimestral", price: 480, description: "3 meses (10% desconto)" },
                    { name: "Semestral", price: 900, description: "6 meses (17% desconto)" },
                    { name: "Anual", price: 1800, description: "12 meses (17% desconto)" },
                  ].map((plan) => (
                    <div
                      key={plan.name}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="font-medium text-card-foreground">{plan.name}</p>
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">R$</span>
                          <Input
                            type="number"
                            defaultValue={plan.price}
                            className="w-24 bg-secondary border-border"
                          />
                        </div>
                        <Button variant="outline" size="sm" className="border-border bg-transparent">
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Button variant="outline" className="border-border bg-transparent">
                    + Adicionar Novo Plano
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Preferências de Notificação</CardTitle>
                <CardDescription>
                  Configure quais notificações deseja receber
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">Novo aluno cadastrado</p>
                      <p className="text-sm text-muted-foreground">
                        Receba uma notificação quando um novo aluno se cadastrar
                      </p>
                    </div>
                    <Switch
                      checked={notifications.newStudent}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, newStudent: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">Lembrete de pagamento</p>
                      <p className="text-sm text-muted-foreground">
                        Notificação de pagamentos próximos do vencimento
                      </p>
                    </div>
                    <Switch
                      checked={notifications.paymentReminder}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, paymentReminder: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">Lembrete de aulas</p>
                      <p className="text-sm text-muted-foreground">
                        Notificação antes do início das aulas
                      </p>
                    </div>
                    <Switch
                      checked={notifications.classReminder}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, classReminder: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">Alerta de graduação</p>
                      <p className="text-sm text-muted-foreground">
                        Notificação quando alunos estão prontos para graduação
                      </p>
                    </div>
                    <Switch
                      checked={notifications.graduationAlert}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, graduationAlert: checked })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Equipe e Instrutores</CardTitle>
                <CardDescription>
                  Gerencie os membros da equipe da academia
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Prof. Roberto Silva", role: "Instrutor Chefe", belt: "Faixa Preta 3° Grau", email: "roberto@academia.com" },
                    { name: "Prof. Anderson Costa", role: "Instrutor", belt: "Faixa Preta 1° Grau", email: "anderson@academia.com" },
                    { name: "Prof. Carla Mendes", role: "Instrutora Kids", belt: "Faixa Marrom", email: "carla@academia.com" },
                    { name: "Maria Admin", role: "Recepção", belt: "-", email: "maria@academia.com" },
                  ].map((member) => (
                    <div
                      key={member.name}
                      className="flex flex-col gap-4 p-4 rounded-lg bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <span className="text-sm font-medium text-muted-foreground">
                            {member.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-card-foreground">{member.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {member.role} {member.belt !== "-" && `• ${member.belt}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pl-14 sm:pl-0">
                        <span className="text-sm text-muted-foreground">{member.email}</span>
                        <Button variant="outline" size="sm" className="border-border bg-transparent">
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    + Adicionar Membro
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
