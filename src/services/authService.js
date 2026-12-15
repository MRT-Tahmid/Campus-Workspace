import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from '@/firebase/firebase'
import { isInstitutionalEmail, normalizeEmail } from '@/lib/validation'

function assertInstitutional(email) {
  if (!isInstitutionalEmail(email)) {
    throw Object.assign(new Error('Non-institutional email'), { code: 'app/non-institutional' })
  }
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback)
}

// True while this user is still the signed-in one
export function isCurrentUser(user) {
  return auth.currentUser === user
}

export async function registerStudent(email, password) {
  assertInstitutional(email)
  const { user } = await createUserWithEmailAndPassword(auth, normalizeEmail(email), password)
  return user
}

export async function loginStudent(email, password) {
  assertInstitutional(email)
  const { user } = await signInWithEmailAndPassword(auth, normalizeEmail(email), password)
  return user
}

export function sendVerification(user) {
  return sendEmailVerification(user)
}

// After the student clicks the email link, the browser still holds old data.
// reload() updates user.emailVerified; getIdToken(true) issues a new ID token so that
// Firestore Security Rules also see email_verified = true.
export async function refreshVerification(user) {
  await reload(user)
  if (user.emailVerified) await user.getIdToken(true)
  return user.emailVerified
}

export function logoutStudent() {
  return signOut(auth)
}
