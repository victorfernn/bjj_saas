'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Users, Dumbbell, BarChart3, Lock } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">BJJ</span>
            </div>
            <span className="font-semibold text-lg">BJJ Manager</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground/70 hover:text-foreground">Recursos</a>
            <a href="#pricing" className="text-foreground/70 hover:text-foreground">Precos</a>
            <a href="#contact" className="text-foreground/70 hover:text-foreground">Contato</a>
          </nav>
          <div className="flex gap-3">
            <Link href="/auth/login">
              <Button variant="outline">Entrar</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Criar Conta</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-balance">
            Gerencie sua academia de Jiu Jitsu com facilidade
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
            Controle alunos, aulas, graduacoes e pagamentos em uma unica plataforma. Tudo que voce precisa para crescer sua academia.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8">
                Comecar Gratuitamente
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8">
              Ver Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Recursos Poderosos</h2>
          <p className="text-foreground/70">Tudo que voce precisa para gerenciar sua academia profissionalmente</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">Gestao de Alunos</h3>
            <p className="text-sm text-foreground/70">Mantenha um registro completo de todos os alunos com historico de graduacoes</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">Agenda de Aulas</h3>
            <p className="text-sm text-foreground/70">Organize suas aulas, controle frequencia e capacidade da sala</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">Relatorios e Analytics</h3>
            <p className="text-sm text-foreground/70">Visualize metricas importantes com graficos intuitivos</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold">Seguranca</h3>
            <p className="text-sm text-foreground/70">Dados protegidos com encriptacao de nivel empresarial</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border text-center space-y-8">
        <h2 className="text-4xl font-bold">Pronto para comecar?</h2>
        <p className="text-foreground/70 text-lg">Junte-se a centenas de academias que usam BJJ Manager</p>
        <Link href="/auth/signup">
          <Button size="lg" className="text-lg px-8">
            Criar Conta Gratis
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center text-foreground/70 text-sm">
          <p>2024 BJJ Manager. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
