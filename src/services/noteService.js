import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '@/firebase/firebase'

// The only collection in the database
const COLLECTION = 'notes'

function toNote(snapshot) {
  // 'estimate' gives a temporary time while the server timestamp is still being written
  const data = snapshot.data({ serverTimestamps: 'estimate' })
  return { id: snapshot.id, ...data, createdAt: data.createdAt?.toDate() ?? null }
}

// LIST: live updates for the signed-in user's notes only.
// Sorting happens here so that no composite index is needed.
export function subscribeToNotes(userId, onNotes, onError) {
  const ownNotes = query(collection(db, COLLECTION), where('userId', '==', userId))
  return onSnapshot(
    ownNotes,
    (snapshot) => {
      const notes = snapshot.docs.map(toNote)
      notes.sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
      onNotes(notes)
    },
    onError,
  )
}

// READ one note
export async function getNote(noteId) {
  const snapshot = await getDoc(doc(db, COLLECTION, noteId))
  if (!snapshot.exists()) throw Object.assign(new Error('Missing note'), { code: 'not-found' })
  return toNote(snapshot)
}

// CREATE: exactly the four required fields
export function createNote(userId, { title, content }) {
  return addDoc(collection(db, COLLECTION), {
    title: title.trim(),
    content: content.trim(),
    userId,
    createdAt: serverTimestamp(),
  })
}

// UPDATE: only title and content, so userId and createdAt stay unchanged
export function updateNote(noteId, { title, content }) {
  return updateDoc(doc(db, COLLECTION, noteId), {
    title: title.trim(),
    content: content.trim(),
  })
}

// DELETE
export function deleteNote(noteId) {
  return deleteDoc(doc(db, COLLECTION, noteId))
}
