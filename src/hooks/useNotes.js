import { useEffect, useState } from 'react'
import { subscribeToNotes } from '@/services/noteService'
import { getErrorMessage } from '@/lib/errors'

// Shared by the Dashboard and Notes pages (both are protected, so userId exists)
export function useNotes(userId) {
  const [state, setState] = useState({ notes: [], loading: true, error: '' })

  useEffect(() => {
    setState({ notes: [], loading: true, error: '' })
    const unsubscribe = subscribeToNotes(
      userId,
      (notes) => setState({ notes, loading: false, error: '' }),
      (error) => setState({ notes: [], loading: false, error: getErrorMessage(error) }),
    )
    // Stop listening when the page closes or the user changes
    return unsubscribe
  }, [userId])

  return state
}
