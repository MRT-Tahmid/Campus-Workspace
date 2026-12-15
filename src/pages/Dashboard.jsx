import { Link } from 'react-router-dom'
import { ArrowRight, Clock, NotebookPen, Plus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useNotes } from '@/hooks/useNotes'
import { formatDate } from '@/lib/date'
import { Button } from '@/components/ui/button'
import PageHeading from '@/components/layout/PageHeading'
import { Skeleton } from '@/components/ui/skeleton'
import Feedback from '@/components/layout/Feedback'
import SummaryCard from '@/components/notes/SummaryCard'
import NoteCard from '@/components/notes/NoteCard'
import EmptyNotes from '@/components/notes/EmptyNotes'

export default function Dashboard() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  // "rahim.uddin@iiuc.ac.bd" -> "rahim.uddin"
  const name = user.email.split('@')[0]

  return (
    <>
      <PageHeading
        title={`Welcome, ${name}`}
        description={`Signed in as ${user.email}`}
        action={
          <Button asChild>
            {/* "?new=1" makes the Notes page open the create form */}
            <Link to="/notes?new=1">
              <Plus /> New note
            </Link>
          </Button>
        }
      />

      {error && <Feedback variant="destructive">{error}</Feedback>}

      {!error && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <SummaryCard icon={NotebookPen} label="Total notes" value={notes.length} loading={loading} />
            <SummaryCard
              icon={Clock}
              label="Latest note created"
              value={notes.length ? formatDate(notes[0].createdAt) : 'None yet'}
              loading={loading}
            />
          </div>

          <section className="mt-8" aria-labelledby="recent-heading">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="recent-heading" className="text-2xl font-semibold">Recent notes</h2>
              <Button asChild variant="link">
                <Link to="/notes">
                  My Notes <ArrowRight />
                </Link>
              </Button>
            </div>

            {loading && <Skeleton className="h-36 w-full" />}
            {!loading && notes.length === 0 && <EmptyNotes />}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {notes.slice(0, 3).map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  )
}
