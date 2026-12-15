import { NotebookPen } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export default function EmptyNotes({ action }) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
        <NotebookPen className="size-9 text-muted-foreground" aria-hidden="true" />
        <h2 className="text-xl font-semibold">No notes yet</h2>
        <p className="max-w-sm text-muted-foreground">Your notes will appear here. Start with today’s lecture or a task you must not forget.</p>
        {action ?? null}
      </CardContent>
    </Card>
  )
}
