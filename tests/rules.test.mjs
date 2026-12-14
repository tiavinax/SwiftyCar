import assert from 'node:assert/strict'
import { initializeApp, deleteApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, setDoc } from 'firebase/firestore'

const projectId = 'demo-swiftycar'
const denied = (error) => error?.code === 'permission-denied'
const app = initializeApp({ apiKey: 'demo-api-key', authDomain: `${projectId}.firebaseapp.com`, projectId }, `rules-${Date.now()}`)
const auth = getAuth(app)
connectAuthEmulator(auth, 'http://127.0.0.1:9098', { disableWarnings: true })
const db = getFirestore(app)
connectFirestoreEmulator(db, '127.0.0.1', 8085)

try {
  await assert.rejects(getDoc(doc(db, 'requests', 'unknown')), denied)
  const first = await createUserWithEmailAndPassword(auth, 'client@example.test', 'password123')
  const firstUid = first.user.uid
  await setDoc(doc(db, 'users', firstUid), { email: first.user.email, role: 'client' })
  await assert.rejects(setDoc(doc(db, 'users', first.user.uid), { email: first.user.email, role: 'admin' }), denied)
  await assert.rejects(setDoc(doc(db, 'companies', first.user.uid), { ownerId: first.user.uid, status: 'approved', nom: 'Interdit' }), denied)
  await createUserWithEmailAndPassword(auth, 'other@example.test', 'password123')
  await assert.rejects(getDoc(doc(db, 'users', firstUid)), denied)
  console.log('Firestore rules tests passed (unauthenticated access, self profile, admin escalation, company validation, private profile).')
} finally {
  await deleteApp(app)
}
