import { Link, useNavigate } from 'react-router-dom'
import { House, LayoutDashboard, NotebookPen } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import Logo from './Logo'
import NavItem from './NavItem'
import UserMenu from './UserMenu'

export default function Navbar() {
  const { user, status, logout } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    // Sign out first: /login sends a signed-in user straight back to the dashboard
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Logo />

        <nav aria-label="Main" className="order-last flex w-full gap-1 sm:order-none sm:w-auto">
          <NavItem to="/" icon={House}>Home</NavItem>
          {status === 'authenticated' && (
            <>
              <NavItem to="/dashboard" icon={LayoutDashboard}>Dashboard</NavItem>
              <NavItem to="/notes" icon={NotebookPen}>My Notes</NavItem>
            </>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {(status === 'authenticated' || status === 'unverified') && (
            <UserMenu email={user.email} onSignOut={handleSignOut} />
          )}
          {status === 'unauthenticated' && (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link to="/login">Sign In</Link>
              </Button>
              <Button asChild size="sm" className="hidden sm:inline-flex">
                <Link to="/register">Create Account</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
