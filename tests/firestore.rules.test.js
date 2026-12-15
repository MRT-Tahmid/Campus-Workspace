// Run with: npm run test:rules   (needs the Firebase CLI and Java 21+)
import test, { after, before, beforeEach } from 'node:test'
import { readFileSync } from 'node:fs'
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing'
import {
  Timestamp, addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where,
} from 'firebase/firestore'

let env

const signedIn = (uid, email, verified = true) =>
  env.authenticatedContext(uid, { email, email_verified: verified }).firestore()
const alice = () => signedIn('alice', 'alice@iiuc.ac.bd')
const bob = () => signedIn('bob', 'bob@cse.iiuc.ac.bd')
const newNote = (extra = {}) => ({ title: 'T', content: 'C', userId: 'alice', createdAt: serverTimestamp(), ...extra })

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-campus',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  })
})
after(() => env?.cleanup())

beforeEach(async () => {
  await env.clearFirestore()
  await env.withSecurityRulesDisabled(async (context) => {
    await setDoc(doc(context.firestore(), 'notes/a1'), {
      title: 'Alice', content: 'private', userId: 'alice', createdAt: Timestamp.fromMillis(1_000_000),
    })
  })
})

test('owner can create, read, list, update and delete', async () => {
  const db = alice()
  await assertSucceeds(addDoc(collection(db, 'notes'), newNote()))
  await assertSucceeds(getDoc(doc(db, 'notes/a1')))
  await assertSucceeds(getDocs(query(collection(db, 'notes'), where('userId', '==', 'alice'))))
  await assertSucceeds(updateDoc(doc(db, 'notes/a1'), { title: 'New', content: 'Text' }))
  await assertSucceeds(deleteDoc(doc(db, 'notes/a1')))
})

test('another student cannot read, list, change or delete the note', async () => {
  const db = bob()
  await assertFails(getDoc(doc(db, 'notes/a1')))
  await assertFails(getDocs(query(collection(db, 'notes'), where('userId', '==', 'alice'))))
  await assertFails(getDocs(collection(db, 'notes')))
  await assertFails(updateDoc(doc(db, 'notes/a1'), { title: 'Hacked' }))
  await assertFails(deleteDoc(doc(db, 'notes/a1')))
})

test('signed-out, unverified and non-institutional users are denied', async () => {
  const users = [
    env.unauthenticatedContext().firestore(),
    signedIn('alice', 'alice@iiuc.ac.bd', false),
    signedIn('alice', 'alice@gmail.com'),
    signedIn('alice', 'alice@fakeac.bd'),
  ]
  for (const db of users) {
    await assertFails(getDoc(doc(db, 'notes/a1')))
    await assertFails(addDoc(collection(db, 'notes'), newNote()))
    await assertFails(deleteDoc(doc(db, 'notes/a1')))
  }
})

test('invalid documents cannot be created', async () => {
  const notes = collection(alice(), 'notes')
  await assertFails(addDoc(notes, newNote({ userId: 'bob' })))
  await assertFails(addDoc(notes, newNote({ extra: true })))
  await assertFails(addDoc(notes, newNote({ title: 5 })))
  await assertFails(addDoc(notes, newNote({ title: '   ' })))
  await assertFails(addDoc(notes, newNote({ content: 'x'.repeat(5001) })))
  await assertFails(addDoc(notes, newNote({ createdAt: Timestamp.fromMillis(0) })))
  await assertFails(addDoc(notes, { title: 'T', content: 'C', userId: 'alice' }))
})

test('owner and creation time cannot be changed', async () => {
  const note = doc(alice(), 'notes/a1')
  await assertFails(updateDoc(note, { userId: 'bob' }))
  await assertFails(updateDoc(note, { createdAt: serverTimestamp() }))
  await assertFails(updateDoc(note, { extra: 'field' }))
})

test('other collections are closed', async () => {
  await assertFails(setDoc(doc(alice(), 'users/alice'), { name: 'Alice' }))
})
