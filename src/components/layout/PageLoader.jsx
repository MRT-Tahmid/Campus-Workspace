import { Skeleton } from '@/components/ui/skeleton'

export default function PageLoader() {
  return (
    <div className="space-y-4 py-4" role="status" aria-label="Loading">
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-5 w-full max-w-md" />
      <div className="grid gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-36" />
        <Skeleton className="h-36" />
        <Skeleton className="hidden h-36 lg:block" />
      </div>
    </div>
  )
}
