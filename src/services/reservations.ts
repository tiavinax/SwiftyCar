import { collection, doc, getDoc, getDocs, query, where, writeBatch } from 'firebase/firestore'

import { utilisateurCourant } from '@/auth'
import { db } from '@/firebase'
import type { Reservation } from '@/types'

function validerDates(dateDebut: string, dateFin: string) {
  const aujourdHui = new Date().toISOString().slice(0, 10)
  const debut = dateDebut.slice(0, 10)
  const fin = dateFin.slice(0, 10)
  const estDateIso = (date: string) => {
    const correspondance = /^(\d{4}-\d{2}-\d{2})(?:T.*)?$/.exec(date)
    if (!correspondance || !Number.isFinite(Date.parse(date))) return false
    const jour = correspondance[1]
    return new Date(`${jour}T00:00:00.000Z`).toISOString().startsWith(jour)
  }

  if (!estDateIso(dateDebut) || !estDateIso(dateFin)) {
    throw new Error('Choisis des dates valides.')
  }
  if (debut < aujourdHui) throw new Error('La date de début est passée.')
  if (fin <= debut) throw new Error('La date de fin doit être après le début.')
}

export async function reserver(carId: string, dateDebut: string, dateFin: string): Promise<string> {
  validerDates(dateDebut, dateFin)

  const user = await utilisateurCourant()
  if (!user) throw new Error('Tu dois être connecté.')

  const carRef = doc(db, 'cars', carId)
  const carSnap = await getDoc(carRef)
  if (!carSnap.exists()) throw new Error('Voiture introuvable.')

  const car = carSnap.data()
  if (!car.disponible) throw new Error("Cette voiture n'est plus disponible.")

  const rentalRef = doc(collection(db, 'rentals'))
  const batch = writeBatch(db)
  // Le lot garde la réservation et l'indisponibilité de la voiture cohérentes.
  batch.set(rentalRef, {
    userId: user.uid,
    carId,
    carNom: `${car.marque} ${car.modele}`,
    dateDebut,
    dateFin,
    statut: 'confirmee',
  })
  batch.update(carRef, { disponible: false })
  await batch.commit()
  return rentalRef.id
}

export async function mesReservations(): Promise<Reservation[]> {
  const user = await utilisateurCourant()
  if (!user) return []

  const q = query(collection(db, 'rentals'), where('userId', '==', user.uid))
  const snap = await getDocs(q)
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as Reservation)
    .sort((a, b) => b.dateDebut.localeCompare(a.dateDebut))
}
