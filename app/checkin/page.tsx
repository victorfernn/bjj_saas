'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckinModal } from '@/components/checkin-modal'
import { QrCode, Clock, Users } from 'lucide-react'

const todayClasses = [
  {
    id: '1',
    name: 'Fundamentos 10h',
    time: '10:00',
    capacity: 15,
    enrolled: 12,
    instructor: 'Instrutor João',
  },
  {
    id: '2',
    name: 'Avançado 18h',
    time: '18:00',
    capacity: 20,
    enrolled: 18,
    instructor: 'Instrutor Carlos',
  },
  {
    id: '3',
    name: 'Kids 17h',
    time: '17:00',
    capacity: 10,
    enrolled: 8,
    instructor: 'Instrutor Ana',
  },
]

export default function CheckinPage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [checkinOpen, setCheckinOpen] = useState(false)

  const openCheckin = (classId: string) => {
    setSelectedClass(classId)
    setCheckinOpen(true)
  }

  const selectedClassData = todayClasses.find((c) => c.id === selectedClass)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Check-in de Aulas</h1>
          <p className="text-foreground/70 mt-2">
            Registre a presença dos alunos nas aulas de hoje
          </p>
        </div>

        <div className="grid gap-4">
          {todayClasses.map((classItem) => (
            <Card key={classItem.id} className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{classItem.name}</CardTitle>
                    <CardDescription>
                      {classItem.instructor} • {classItem.time}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      <QrCode className="w-4 h-4" />
                      QR Code
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => openCheckin(classItem.id)}
                      className="gap-2"
                    >
                      <Users className="w-4 h-4" />
                      Check-in
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-sm">
                      {classItem.enrolled}/{classItem.capacity} inscritos
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground/70">{classItem.time}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedClassData && (
        <CheckinModal
          classId={selectedClass!}
          className={selectedClassData.name}
          open={checkinOpen}
          onOpenChange={setCheckinOpen}
        />
      )}
    </DashboardLayout>
  )
}
