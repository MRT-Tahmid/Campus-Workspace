import { useState } from 'react'
import { MailCheck, RefreshCw, Send } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/errors'
import { Button } from '@/components/ui/button'
import Feedback from '@/components/layout/Feedback'
import AuthCard from './AuthCard'

export default function VerifyEmailPanel() {
  const { user, verificationEmail, resendVerification, checkVerification, logout } = useAuth()
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState(null)

  // Runs one of the async actions while disabling the buttons
  async function run(name, action) {
    setBusy(name)
    setMessage(null)
    try {
      await action()
    } catch (error) {
      setMessage({ variant: 'destructive', text: getErrorMessage(error) })
    } finally {
      setBusy('')
    }
  }

  const handleCheck = () =>
    run('check', async () => {
      const verified = await checkVerification()
      if (!verified) {
        setMessage({ variant: 'destructive', text: 'Not verified yet. Open the link in your email, then try again.' })
      }
    })

  const handleResend = () =>
    run('resend', async () => {
      await resendVerification()
      setMessage({ variant: 'success', text: 'Verification email sent again.' })
    })

  return (
    <AuthCard title="Verify your email" description="Your workspace opens after your address is verified.">
      {!message && verificationEmail === 'sent' && (
        <Feedback variant="success">Account created. A verification link was sent to your email.</Feedback>
      )}
      {!message && verificationEmail === 'failed' && (
        <Feedback variant="destructive">
          Your account was created, but the email could not be sent. Use “Resend email”.
        </Feedback>
      )}
      {message && <Feedback variant={message.variant}>{message.text}</Feedback>}

      <p className="text-sm">
        Open the verification link for <strong className="break-all">{user.email}</strong>, then return here.
        Check your spam folder if you cannot find it.
      </p>

      <Button className="w-full" onClick={handleCheck} disabled={Boolean(busy)}>
        {busy === 'check' ? <RefreshCw className="animate-spin" /> : <MailCheck />}
        I have verified my email
      </Button>
      <Button variant="outline" className="w-full" onClick={handleResend} disabled={Boolean(busy)}>
        <Send />
        {busy === 'resend' ? 'Sending…' : 'Resend email'}
      </Button>
      <Button variant="link" className="w-full" onClick={logout} disabled={Boolean(busy)}>
        Use a different account
      </Button>
    </AuthCard>
  )
}
