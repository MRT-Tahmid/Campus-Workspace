import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
        <GraduationCap className="size-5" aria-hidden="true" />
      </span>
      <span className="font-serif text-lg font-semibold leading-tight">Campus Workspace</span>
    </Link>
  )
}
