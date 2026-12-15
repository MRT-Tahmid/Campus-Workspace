import { useState } from 'react'
import { getErrorMessage } from '@/lib/errors'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { DialogFooter } from '@/components/ui/dialog'
import Feedback from '@/components/layout/Feedback'

export default function DeleteNoteDialog({ note, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  async function handleDelete() {
    setDeleting(true)
    setError('')
    try {
      await onConfirm(note)
    } catch (caught) {
      setError(getErrorMessage(caught))
      setDeleting(false)
    }
  }

  return (
    <AlertDialog open onOpenChange={(open) => !open && !deleting && onClose()}>
      <AlertDialogContent>
        <AlertDialogTitle>Delete this note?</AlertDialogTitle>
        <AlertDialogDescription>“{note.title}” will be permanently removed.</AlertDialogDescription>
        {error && <Feedback variant="destructive">{error}</Feedback>}
        <DialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="outline" disabled={deleting}>Cancel</Button>
          </AlertDialogCancel>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete note'}
          </Button>
        </DialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
