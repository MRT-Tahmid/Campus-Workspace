import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

// NavLink knows whether its route is active and adds aria-current="page"
export default function NavItem({ to, icon: Icon, children }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          'flex items-center gap-2 rounded-md px-3 py-2 font-semibold transition-colors',
          isActive ? 'bg-secondary text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        )
      }
    >
      <Icon className="size-4" aria-hidden="true" />
      {children}
    </NavLink>
  )
}
