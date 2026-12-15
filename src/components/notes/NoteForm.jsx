import { useState } from 'react'
import { NOTE_LIMITS, validateNote } from '@/lib/validation'
import { getErrorMessage } from '@/lib/errors'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { DialogFooter } from '@/components/ui/dialog'
import FormField from '@/components/auth/FormField'
import Feedback from '@/components/layout/Feedback'

// Used for both "new" and "edit": initialNote decides the starting values
export default function NoteForm({ initialNote, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialNote?.title ?? '')
  const [content, setContent] = useState(initialNote?.content ?? '')
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateNote({ title, content })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSaving(true)
    setSaveError('')
    try {
      await onSubmit({ title, content })
    } catch (error) {
      // Keep the form open so the text is not lost
      setSaveError(getErrorMessage(error))
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {saveError && <Feedback variant="destructive">{saveError}</Feedback>}

      <FormField id="title" label="Title" error={errors.title}>
        <Input
          id="title"
          value={title}
          maxLength={NOTE_LIMITS.title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby="title-message"
        />
      </FormField>

      <FormField id="content" label="Content" error={errors.content} hint={`${content.length} / ${NOTE_LIMITS.content}`}>
        <Textarea
          id="content"
          rows={8}
          value={content}
          maxLength={NOTE_LIMITS.content}
          onChange={(event) => setContent(event.target.value)}
          aria-invalid={Boolean(errors.content)}
          aria-describedby="content-message"
        />
      </FormField>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save note'}
        </Button>
      </DialogFooter>
    </form>
  )
}
