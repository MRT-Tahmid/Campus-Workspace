import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { isFirebaseConfigured } from '@/firebase/firebase'
import { getErrorMessage } from '@/lib/errors'
import { PASSWORD_HINT, validateEmail, validatePassword } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AuthCard from '@/components/auth/AuthCard'
import FormField from '@/components/auth/FormField'
import PasswordInput from '@/components/auth/PasswordInput'
import SetupNotice from '@/components/auth/SetupNotice'
import Feedback from '@/components/layout/Feedback'
import PageLoader from '@/components/layout/PageLoader'

export default function Register() {
  const { status, register } = useAuth()
  const [form, setForm] = useState({ email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (status === 'loading') return <PageLoader />
  // A new account is signed in but unverified: /login shows the verification steps
  if (status === 'unverified') return <Navigate to="/login" replace />
  if (status === 'authenticated') return <Navigate to="/dashboard" replace />

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    const nextErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: form.confirmPassword === form.password ? '' : 'Passwords do not match.',
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setSubmitting(true)
    try {
      await register(form.email, form.password)
    } catch (error) {
      setFormError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthCard title="Create your account" description="Only institutional ac.bd email addresses can register.">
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

        <FormField id="password" label="Password" hint={PASSWORD_HINT} error={errors.password}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby="password-message"
          />
        </FormField>

        <FormField id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby="confirmPassword-message"
          />
        </FormField>

        <Button type="submit" className="w-full" disabled={submitting || !isFirebaseConfigured}>
          <UserPlus />
          {submitting ? 'Creating account…' : 'Create Account'}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-accent-foreground underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  )
}
