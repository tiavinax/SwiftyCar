import { initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

const app = initializeApp({ projectId: 'demo-swiftycar' }, 'swiftycar-seed')
const auth = getAuth(app)
const db = getFirestore(app)
const entries = [
  { email: 'admin@demo.test', password: 'demo1234', role: 'admin' },
  { email: 'client@demo.test', password: 'demo1234', role: 'client' },
  { email: 'agence-a@demo.test', password: 'demo1234', role: 'company', nom: 'Tana Mobilité', ville: 'Antananarivo', status: 'approved' },
  { email: 'agence-b@demo.test', password: 'demo1234', role: 'company', nom: 'Route Mada', ville: 'Antananarivo', status: 'approved' },
  { email: 'attente@demo.test', password: 'demo1234', role: 'company', nom: 'Lemur Location', ville: 'Antsirabe', status: 'pending' },
]
for (const entry of entries) {
  let user
  try {
    user = await auth.createUser({ email: entry.email, password: entry.password })
  } catch (error) {
    if (error?.code !== 'auth/email-already-exists') throw error
    user = await auth.getUserByEmail(entry.email)
  }
  const uid = user.uid
  if (entry.role === 'admin') {
    await db.doc(`admins/${uid}`).set({ createdAt: FieldValue.serverTimestamp() })
  } else {
    const batch = db.batch()
    batch.set(db.doc(`users/${uid}`), {
      email: entry.email,
      role: entry.role,
      ...(entry.role === 'company' ? { companyId: uid } : {}),
    })
    if (entry.role === 'company') batch.set(db.doc(`companies/${uid}`), {
      ownerId: uid,
      nom: entry.nom,
      ville: entry.ville,
      type: 'agence',
      telephone: '0340000000',
      status: entry.status,
      createdAt: FieldValue.serverTimestamp(),
    })
    await batch.commit()
  }
  console.log(`Prêt : ${entry.email} / ${entry.password}`)
}
console.log('Démo prête : 1 admin, 1 client, 2 entreprises validées et 1 en attente.')
