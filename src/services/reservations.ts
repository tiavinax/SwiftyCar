import { addDoc, collection, doc, getDoc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import { auth, db } from '@/firebase'
import type { Reservation } from '@/types'

export async function reserver(carId: string, dateDebut: string, dateFin: string): Promise<string> {
  const user = auth.currentUser
  if (!user) throw new Error('Tu dois être connecté.')

  const carRef = doc(db, 'cars', carId)
  const carSnap = await getDoc(carRef)
  if (!carSnap.exists()) throw new Error('Voiture introuvable.')

  const car = carSnap.data()
  if (!car.disponible) throw new Error("Cette voiture n'est plus disponible.")

  const ref = await addDoc(collection(db, 'rentals'), {
    userId: user.uid,
    carId,
    carNom: `${car.marque} ${car.modele}`,
    dateDebut,
    dateFin,
    statut: 'confirmee',
  })
  await updateDoc(carRef, { disponible: false })
  return ref.id
}

export async function mesReservations(): Promise<Reservation[]> {
  const user = auth.currentUser
  if (!user) return []

  const q = query(collection(db, 'rentals'), where('userId', '==', user.uid))
  const snap = await getDocs(q)
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as Reservation)
    .sort((a, b) => b.dateDebut.localeCompare(a.dateDebut))
}