import { isFirebaseConfigured } from '@/firebase/firebase'
import Feedback from '@/components/layout/Feedback'

export default function SetupNotice() {
  if (isFirebaseConfigured) return null
  return (
    <Feedback>
      Firebase is not configured yet, so accounts are unavailable. Add the values listed in .env.example to
      .env.local (or to Vercel) and restart. See README.md.
    </Feedback>
  )
}
