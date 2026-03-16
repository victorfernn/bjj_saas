'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, TrendingUp } from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const frequencyData = [
  { month: 'Jan', presentes: 240, faltas: 60 },
  { month: 'Fev', presentes: 280, faltas: 40 },
  { month: 'Mar', presentes: 320, faltas: 30 },
  { month: 'Abr', presentes: 300, faltas: 50 },
  { month: 'Mai', presentes: 350, faltas: 20 },
  { month: 'Jun', presentes: 380, faltas: 10 },
]

const revenueData = [
  { month: 'Jan', receita: 8000, devido: 2000 },
  { month: 'Fev', receita: 8500, devido: 1500 },
  { month: 'Mar', receita: 9200, devido: 1000 },
  { month: 'Abr', receita: 9000, devido: 1500 },
  { month: 'Mai', receita: 9800, devido: 800 },
  { month: 'Jun', receita: 10200, devido: 500 },
]

const beltDistribution = [
  { name: 'Branca', value: 25, color: '#e5e7eb' },
  { name: 'Azul', value: 35, color: '#3b82f6' },
  { name: 'Roxa', value: 20, color: '#a855f7' },
  { name: 'Marrom', value: 12, color: '#92400e' },
  { name: 'Preta', value: 8, color: '#000000' },
]

const studentMetrics = [
  { label: 'Taxa de Retenção', value: '94%', change: '+3%', trend: 'up' },
  { label: 'Frequência Média', value: '82%', change: '-2%', trend: 'down' },
  { label: 'Novos Alunos', value: '12', change: '+5', trend: 'up' },
  { label: 'Cancelamentos', value: '2', change: '-1', trend: 'down' },
]

export default function RelatoriosPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Relatórios e Analytics</h1>
            <p className="text-foreground/70 mt-2">
              Análise completa do desempenho da sua academia
            </p>
          </div>
          <Button className="gap-2">
            <Download className="w-4 h-4" />
            Exportar Relatório
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {studentMetrics.map((metric) => (
            <Card key={metric.label}>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-foreground/70">
                  {metric.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className={`text-xs mt-1 ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {metric.change}
                    </p>
                  </div>
                  <TrendingUp className={`w-5 h-5 ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Frequency Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Frequência Mensal</CardTitle>
              <CardDescription>
                Presença vs Faltas ao longo dos últimos meses
              </CardDescription>
            </CardHeader>
            <CardContent>
              {mounted ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={frequencyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="presentes" fill="#10b981" />
                    <Bar dataKey="faltas" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">Carregando...</div>
              )}
            </CardContent>
          </Card>

          {/* Belt Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Distribuição de Faixas</CardTitle>
              <CardDescription>
                Total de alunos por faixa
              </CardDescription>
            </CardHeader>
            <CardContent>
              {mounted ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={beltDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {beltDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">Carregando...</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Receita Mensal</CardTitle>
            <CardDescription>
              Receita vs Valores a Receber
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mounted ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `R$ ${value.toLocaleString('pt-BR')}`} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="receita" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Receita Recebida"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="devido" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    name="A Receber"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">Carregando...</div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
