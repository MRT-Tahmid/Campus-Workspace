import { Eye, Pencil, Trash2 } from 'lucide-react'
import { formatDate } from '@/lib/date'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

// Receives the note and the event handlers as props.
// A button appears only when its handler is passed (the dashboard passes none).
export default function NoteCard({ note, onView, onEdit, onDelete }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="line-clamp-2 break-words">{note.title}</CardTitle>
        <CardDescription>
          <time dateTime={note.createdAt?.toISOString()}>Created {formatDate(note.createdAt)}</time>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="line-clamp-4 whitespace-pre-wrap break-words">{note.content}</p>
      </CardContent>
      {(onView || onEdit || onDelete) && (
        <CardFooter className="justify-end gap-1">
          {onView && (
            <Button variant="ghost" size="sm" onClick={() => onView(note)} aria-label={`View ${note.title}`}>
              <Eye /> View
            </Button>
          )}
          {onEdit && (
            <Button variant="ghost" size="sm" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}>
              <Pencil /> Edit
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onDelete(note)}
              aria-label={`Delete ${note.title}`}
            >
              <Trash2 /> Delete
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
