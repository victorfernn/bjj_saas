import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RecentStudents } from "@/components/dashboard/recent-students"
import { UpcomingClasses } from "@/components/dashboard/upcoming-classes"
import { BeltDistribution } from "@/components/dashboard/belt-distribution"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Bem-vindo ao painel de controle da sua academia
          </p>
        </div>

        <StatsCards />

        <div className="grid gap-6 lg:grid-cols-2">
          <UpcomingClasses />
          <BeltDistribution />
        </div>

        <RecentStudents />
      </div>
    </DashboardLayout>
  )
}
