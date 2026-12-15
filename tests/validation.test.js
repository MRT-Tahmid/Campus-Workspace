import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { isInstitutionalEmail, validateEmail, validateNote, validatePassword } from '../src/lib/validation.js'

const ACCEPTED = ['student@iiuc.ac.bd', 'example@ac.bd', 'user@department.ac.bd', 'a.b@cse.iiuc.ac.bd', ' Student@IIUC.AC.BD ']
const REJECTED = [
  'user@gmail.com', 'user@yahoo.com', 'user@example.com', 'user@fakeac.bd', 'user@ac.bd.evil.com',
  'user@iiuc.ac.bd.com', 'user@iiuc.edu', '@ac.bd', 'ac.bd', 'a@b@ac.bd', 'user@.ac.bd', '',
]

test('accepts institutional emails', () => {
  for (const email of ACCEPTED) assert.equal(isInstitutionalEmail(email), true, email)
})

test('rejects every other email', () => {
  for (const email of REJECTED) assert.equal(isInstitutionalEmail(email), false, email)
})

test('firestore.rules uses a pattern that agrees with the frontend', () => {
  const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8')
  const pattern = new RegExp(rules.match(/matches\('(.+?)'\)/)[1])
  for (const email of ACCEPTED) assert.equal(pattern.test(email.trim().toLowerCase()), true, email)
  for (const email of REJECTED) assert.equal(pattern.test(email), false, email)
})

test('email, password and note messages', () => {
  assert.match(validateEmail(''), /Enter/)
  assert.match(validateEmail('abc'), /valid/)
  assert.match(validateEmail('a@gmail.com'), /ac\.bd/)
  assert.equal(validateEmail('a@ac.bd'), '')
  assert.ok(validatePassword('short1'))
  assert.ok(validatePassword('onlyletters'))
  assert.ok(validatePassword('12345678'))
  assert.equal(validatePassword('campus2026'), '')
  assert.deepEqual(validateNote({ title: 'T', content: 'C' }), {})
  assert.ok(validateNote({ title: '  ', content: 'C' }).title)
  assert.ok(validateNote({ title: 'T', content: 'x'.repeat(5001) }).content)
})
