import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import PageLoader from '@/components/layout/PageLoader'

export default function ProtectedRoute() {
  const { status, signedOut } = useAuth()
  const location = useLocation()

  // Wait for Firebase before deciding, otherwise a refresh would bounce to /login
  if (status === 'loading') return <PageLoader />

  // Signed-out and unverified users both go to /login
  if (status !== 'authenticated') {
    // Remember the requested page, but not the page someone deliberately signed out from
    const state = signedOut ? null : { from: location.pathname + location.search }
    return <Navigate to="/login" replace state={state} />
  }

  return <Outlet />
}
