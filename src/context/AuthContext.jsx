import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isFirebaseConfigured } from '@/firebase/firebase'
import * as authService from '@/services/authService'
import { isInstitutionalEmail } from '@/lib/validation'

export const AuthContext = createContext(null)

// The app is always in exactly one of these four states
function getStatus(user) {
  if (!user) return 'unauthenticated'
  return user.emailVerified ? 'authenticated' : 'unverified'
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState({
    user: null,
    status: isFirebaseConfigured ? 'loading' : 'unauthenticated',
  })
  // 'sent' or 'failed': result of the last automatic verification email
  const [verificationEmail, setVerificationEmail] = useState(null)

  // True after the user presses "Sign out" (as opposed to opening a private page while signed out)
  const signingOut = useRef(false)

  const applyUser = useCallback((user) => {
    if (user) signingOut.current = false
    setSession({ user, status: getStatus(user), signedOut: !user && signingOut.current })
  }, [])

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined

    // Firebase calls this on page load, sign-in and sign-out
    const unsubscribe = authService.watchAuth(async (user) => {
      if (user && !isInstitutionalEmail(user.email)) {
        await authService.logoutStudent()
        return
      }
      try {
        if (user && !user.emailVerified) {
          // The link may have been clicked while the app was closed
          await authService.refreshVerification(user)
        } else if (user) {
          // Make sure a saved token is not older than the verification
          const { claims } = await user.getIdTokenResult()
          if (!claims.email_verified) await user.getIdToken(true)
        }
      } catch {
        // Offline: continue with the saved user; Firestore rules still protect the data
      }
      // Ignore this result if the user changed while we were waiting
      if (user && !authService.isCurrentUser(user)) return
      applyUser(user)
    })

    return unsubscribe
  }, [applyUser])

  const value = useMemo(
    () => ({
      ...session,
      verificationEmail,

      async register(email, password) {
        const user = await authService.registerStudent(email, password)
        try {
          await authService.sendVerification(user)
          setVerificationEmail('sent')
        } catch {
          setVerificationEmail('failed')
        }
      },

      async login(email, password) {
        setVerificationEmail(null)
        await authService.loginStudent(email, password)
      },

      async resendVerification() {
        await authService.sendVerification(session.user)
        setVerificationEmail('sent')
      },

      async checkVerification() {
        const verified = await authService.refreshVerification(session.user)
        // reload() does not trigger onAuthStateChanged, so update the state ourselves
        if (verified) applyUser(session.user)
        return verified
      },

      async logout() {
        setVerificationEmail(null)
        signingOut.current = true
        await authService.logoutStudent()
      },
    }),
    [session, verificationEmail, applyUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
