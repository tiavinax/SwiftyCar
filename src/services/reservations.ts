import { addDoc, collection, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import { auth, db } from '@/firebase'
import { utilisateurCourant } from '@/auth'

export interface Reservation {
  id: string
  carId: string
  dateDebut: string
  dateFin: string
  statut: string
}

// Crée une réservation pour l'utilisateur connecté, rend la voiture indisponible,
// puis renvoie l'id de la réservation.
export async function reserver(carId: string, dateDebut: string, dateFin: string): Promise<string> {
  const user = auth.currentUser ?? (await utilisateurCourant())
  if (!user) throw new Error('Utilisateur non connecté')

  if (new Date(dateFin) <= new Date(dateDebut)) {
    throw new Error('La date de fin doit être après la date de début')
  }

  // 1. Enregistrer la réservation dans `rentals`
  const ref = await addDoc(collection(db, 'rentals'), {
    userId: user.uid,
    carId,
    dateDebut,
    dateFin,
    statut: 'confirmee',
  })

  // 2. La voiture n'est plus disponible
  await updateDoc(doc(db, 'cars', carId), { disponible: false })

  return ref.id
}

// Réservations de l'utilisateur connecté
export async function mesReservations(): Promise<Reservation[]> {
  const user = await utilisateurCourant()
  if (!user) return []

  const q = query(collection(db, 'rentals'), where('userId', '==', user.uid))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Reservation)
}
