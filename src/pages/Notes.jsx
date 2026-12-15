import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useNotes } from '@/hooks/useNotes'
import { createNote, deleteNote, updateNote } from '@/services/noteService'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import PageHeading from '@/components/layout/PageHeading'
import PageLoader from '@/components/layout/PageLoader'
import Feedback from '@/components/layout/Feedback'
import NoteCard from '@/components/notes/NoteCard'
import NoteForm from '@/components/notes/NoteForm'
import NoteViewDialog from '@/components/notes/NoteViewDialog'
import DeleteNoteDialog from '@/components/notes/DeleteNoteDialog'
import EmptyNotes from '@/components/notes/EmptyNotes'

export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  const [searchParams, setSearchParams] = useSearchParams()

  // Which dialog is open: null, or { type: 'create' | 'view' | 'edit' | 'delete', note }
  const [dialog, setDialog] = useState(searchParams.has('new') ? { type: 'create' } : null)
  const [success, setSuccess] = useState('')

  function openDialog(type, note) {
    setSuccess('')
    setDialog({ type, note })
  }

  function closeDialog() {
    setDialog(null)
    if (searchParams.has('new')) setSearchParams({}, { replace: true })
  }

  function finish(message) {
    closeDialog()
    setSuccess(message)
  }

  async function handleSave(values) {
    if (dialog.type === 'edit') {
      await updateNote(dialog.note.id, values)
      finish('Note updated.')
    } else {
      await createNote(user.uid, values)
      finish('Note created.')
    }
  }

  async function handleDelete(note) {
    await deleteNote(note.id)
    finish('Note deleted.')
  }

  const newNoteButton = (
    <Button onClick={() => openDialog('create')}>
      <Plus /> New note
    </Button>
  )
  const isFormOpen = dialog?.type === 'create' || dialog?.type === 'edit'

  return (
    <>
      <PageHeading title="My Notes" description="Only you can see these notes." action={newNoteButton} />

      <div className="mb-4 empty:hidden" aria-live="polite">
        {success && <Feedback variant="success">{success}</Feedback>}
        {error && <Feedback variant="destructive">{error}</Feedback>}
      </div>

      {loading && <PageLoader />}
      {!loading && !error && notes.length === 0 && <EmptyNotes action={newNoteButton} />}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <li key={note.id}>
            <NoteCard
              note={note}
              onView={(selected) => openDialog('view', selected)}
              onEdit={(selected) => openDialog('edit', selected)}
              onDelete={(selected) => openDialog('delete', selected)}
            />
          </li>
        ))}
      </ul>

      <Dialog open={isFormOpen} onOpenChange={(open) => !open && closeDialog()}>
        {/* Clicking outside must not discard typed text */}
        <DialogContent onInteractOutside={(event) => event.preventDefault()}>
          <DialogHeader>
            <DialogTitle>{dialog?.type === 'edit' ? 'Edit note' : 'New note'}</DialogTitle>
            <DialogDescription>Both the title and the content are required.</DialogDescription>
          </DialogHeader>
          {isFormOpen && (
            <NoteForm key={dialog.note?.id ?? 'new'} initialNote={dialog.note} onSubmit={handleSave} onCancel={closeDialog} />
          )}
        </DialogContent>
      </Dialog>

      {dialog?.type === 'view' && <NoteViewDialog noteId={dialog.note.id} onClose={closeDialog} />}
      {dialog?.type === 'delete' && (
        <DeleteNoteDialog note={dialog.note} onConfirm={handleDelete} onClose={closeDialog} />
      )}
    </>
  )
}
