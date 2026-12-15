// Turns Firebase error codes into messages a student can understand
const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Sign in instead.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/weak-password': 'That password is too weak.',
  'auth/password-does-not-meet-requirements': 'That password does not meet the password policy.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in the Firebase project.',
  'auth/user-token-expired': 'Your session expired. Sign in again.',
  'app/non-institutional': 'Only institutional ac.bd accounts can use Campus Workspace.',
  'permission-denied': 'Permission denied. Check that your email is verified and the Firestore rules are published.',
  unavailable: 'The database is unreachable. Check your internet connection.',
  'not-found': 'That note no longer exists.',
}

export function getErrorMessage(error) {
  return MESSAGES[error?.code] ?? 'Something went wrong. Please try again.'
}
