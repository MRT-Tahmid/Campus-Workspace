// Pure functions (no React, no Firebase) so they are easy to test and explain.

// Matches name@ac.bd and name@anything.ac.bd, but not name@fakeac.bd or name@ac.bd.com
// The same pattern is used again in firestore.rules.
const INSTITUTIONAL_EMAIL = /^[^@\s]+@([a-z0-9-]+\.)*ac\.bd$/

export const PASSWORD_HINT = 'At least 8 characters, with a letter and a number.'
export const NOTE_LIMITS = { title: 120, content: 5000 }

export function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

export function isInstitutionalEmail(email) {
  return INSTITUTIONAL_EMAIL.test(normalizeEmail(email ?? ''))
}

// Each validator returns an error message, or an empty string when the value is valid
export function validateEmail(email) {
  if (!email.trim()) return 'Enter your institutional email address.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Enter a valid email address.'
  if (!isInstitutionalEmail(email)) return 'Use your institutional email ending in ac.bd (for example name@iiuc.ac.bd).'
  return ''
}

export function validatePassword(password) {
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return `Password too weak. ${PASSWORD_HINT}`
  }
  return ''
}

export function validateNote({ title, content }) {
  const errors = {}
  if (!title.trim()) errors.title = 'Give your note a title.'
  else if (title.trim().length > NOTE_LIMITS.title) errors.title = `Keep the title under ${NOTE_LIMITS.title} characters.`
  if (!content.trim()) errors.content = 'Write something in your note.'
  else if (content.trim().length > NOTE_LIMITS.content) errors.content = `Keep the note under ${NOTE_LIMITS.content} characters.`
  return errors
}
