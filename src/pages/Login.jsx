import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { isFirebaseConfigured } from '@/firebase/firebase'
import { getErrorMessage } from '@/lib/errors'
import { validateEmail } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AuthCard from '@/components/auth/AuthCard'
import FormField from '@/components/auth/FormField'
import PasswordInput from '@/components/auth/PasswordInput'
import SetupNotice from '@/components/auth/SetupNotice'
import VerifyEmailPanel from '@/components/auth/VerifyEmailPanel'
import Feedback from '@/components/layout/Feedback'
import PageLoader from '@/components/layout/PageLoader'

export default function Login() {
  const { status, login } = useAuth()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (status === 'loading') return <PageLoader />
  if (status === 'unverified') return <VerifyEmailPanel />
  // Return to the page the user originally asked for
  if (status === 'authenticated') return <Navigate to={location.state?.from ?? '/dashboard'} replace />

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    const nextErrors = {
      email: validateEmail(form.email),
      password: form.password ? '' : 'Enter your password.',
    }
    setErrors(nextErrors)
    if (nextErrors.email || nextErrors.password) return

    setSubmitting(true)
    try {
      await login(form.email, form.password)
    } catch (error) {
      setFormError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthCard title="Sign in" description="Use your institutional account. You stay signed in on this device.">
      <SetupNotice />
      {formError && <Feedback variant="destructive">{formError}</Feedback>}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField id="email" label="Institutional email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@iiuc.ac.bd"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="email-message"
          />
        </FormField>

        <FormField id="password" label="Password" error={errors.password}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby="password-message"
          />
        </FormField>

        <Button type="submit" className="w-full" disabled={submitting || !isFirebaseConfigured}>
          <LogIn />
          {submitting ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        New here?{' '}
        <Link to="/register" className="font-semibold text-accent-foreground underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthCard>
  )
}
