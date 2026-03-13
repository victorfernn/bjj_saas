'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CheckCircle, XCircle } from 'lucide-react'

interface CheckinModalProps {
  classId: string
  className: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

const mockStudents = [
  { id: '1', name: 'Carlos Silva', belt: 'Azul' },
  { id: '2', name: 'Ana Costa', belt: 'Roxa' },
  { id: '3', name: 'João Santos', belt: 'Marrom' },
  { id: '4', name: 'Maria Oliveira', belt: 'Branca' },
]

export function CheckinModal({
  classId,
  className,
  open,
  onOpenChange,
}: CheckinModalProps) {
  const [checkins, setCheckins] = useState<Set<string>>(new Set())
  const [search, setSearch] = useState('')

  const toggleCheckin = (studentId: string) => {
    const newCheckins = new Set(checkins)
    if (newCheckins.has(studentId)) {
      newCheckins.delete(studentId)
    } else {
      newCheckins.add(studentId)
    }
    setCheckins(newCheckins)
  }

  const filteredStudents = mockStudents.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleSave = () => {
    console.log('[v0] Checkins salvos:', Array.from(checkins))
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Check-in: {className}</DialogTitle>
          <DialogDescription>
            Marque os alunos que compareceram à aula
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="search">Buscar aluno</Label>
            <Input
              id="search"
              placeholder="Digite o nome do aluno..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="border border-border rounded-lg divide-y max-h-80 overflow-y-auto">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between p-4 hover:bg-secondary/50 cursor-pointer"
                onClick={() => toggleCheckin(student.id)}
              >
                <div className="flex items-center gap-3 flex-1">
                  {checkins.has(student.id) ? (
                    <CheckCircle className="w-5 h-5 text-primary" />
                  ) : (
                    <XCircle className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-foreground/70">{student.belt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Salvar Check-in ({checkins.size})
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
