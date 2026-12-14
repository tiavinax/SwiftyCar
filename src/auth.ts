import { onAuthStateChanged, type User } from 'firebase/auth'

import { auth } from '@/firebase'

// Attend que Firebase ait fini de retrouver la session, puis renvoie l'utilisateur (ou null)
export function utilisateurCourant(): Promise<User | null> {
  return new Promise((resolve) => {
    const arreter = onAuthStateChanged(auth, (user) => {
      arreter()
      resolve(user)
    })
  })
}