import { useEffect, useState } from 'react'
import { getNote } from '@/services/noteService'
import { getErrorMessage } from '@/lib/errors'
import { formatDate } from '@/lib/date'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import Feedback from '@/components/layout/Feedback'

// Reads one document from Firestore and shows it in full
export default function NoteViewDialog({ noteId, onClose }) {
  const [state, setState] = useState({ note: null, error: '' })

  useEffect(() => {
    let active = true
    getNote(noteId)
      .then((note) => active && setState({ note, error: '' }))
      .catch((error) => active && setState({ note: null, error: getErrorMessage(error) }))
    return () => {
      active = false
    }
  }, [noteId])

  const { note, error } = state

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{note?.title ?? 'Note'}</DialogTitle>
          <DialogDescription>{note ? `Created ${formatDate(note.createdAt)}` : 'Reading your note'}</DialogDescription>
        </DialogHeader>
        {error && <Feedback variant="destructive">{error}</Feedback>}
        {!note && !error && <Skeleton className="h-24" />}
        {note && <p className="whitespace-pre-wrap break-words">{note.content}</p>}
      </DialogContent>
    </Dialog>
  )
}
