import { Link } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <SearchX className="size-12 text-muted-foreground" aria-hidden="true" />
      <p className="font-semibold text-accent-foreground">Error 404</p>
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="max-w-sm text-muted-foreground">The address may be mistyped, or the page has moved.</p>
      <Button asChild className="mt-2">
        <Link to="/">
          <ArrowLeft /> Back to homepage
        </Link>
      </Button>
    </div>
  )
}
