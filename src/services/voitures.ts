import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'

import { utilisateurCourant } from '@/auth'
import { db } from '@/firebase'
import type { Voiture } from '@/types'

export interface NouvelleVoiture {
  marque: string
  modele: string
  annee: number
  immatriculation: string
  prixParJour: number
  places: number
  transmission: Voiture['transmission']
  carburant: Voiture['carburant']
  kilometrage: number
}

const taillePhotoMax = 150 * 1024

async function entrepriseCourante(): Promise<string> {
  const user = await utilisateurCourant()
  if (!user) throw new Error('Connectez-vous pour continuer.')

  const profil = await getDoc(doc(db, 'users', user.uid))
  const companyId = profil.data()?.companyId
  if (!profil.exists() || typeof companyId !== 'string' || !companyId) {
    throw new Error('Aucune entreprise n’est associée à ce compte.')
  }
  return companyId
}

async function compresserPhoto(photo: File): Promise<Blob> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(photo.type)) {
    throw new Error('Choisissez un fichier image (JPG, PNG ou WebP).')
  }
  if (photo.type === 'image/jpeg' && photo.size <= taillePhotoMax) return photo

  const image = await createImageBitmap(photo)
  const canvas = document.createElement('canvas')
  const facteur = Math.min(1, 1600 / Math.max(image.width, image.height))
  canvas.width = Math.round(image.width * facteur)
  canvas.height = Math.round(image.height * facteur)

  const contexte = canvas.getContext('2d')
  if (!contexte) throw new Error('Impossible de préparer cette image.')
  contexte.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  for (const qualite of [0.82, 0.68, 0.54, 0.4, 0.28]) {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', qualite),
    )
    if (blob && blob.size <= taillePhotoMax) return blob
  }
  throw new Error('Cette image dépasse 150 Ko après compression. Choisissez une image plus petite.')
}

function convertirEnDataUrl(photo: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const lecteur = new FileReader()
    lecteur.onload = () => typeof lecteur.result === 'string'
      ? resolve(lecteur.result)
      : reject(new Error('Impossible de lire la photo sélectionnée.'))
    lecteur.onerror = () => reject(new Error('Impossible de lire la photo sélectionnée.'))
    lecteur.readAsDataURL(photo)
  })
}

export async function mesVoitures(): Promise<Voiture[]> {
  const companyId = await entrepriseCourante()
  const snapshot = await getDocs(collection(db, 'companies', companyId, 'cars'))
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }) as Voiture)
    .sort((a, b) => a.marque.localeCompare(b.marque, 'fr'))
}

export async function voitureParId(carId: string): Promise<Voiture | null> {
  const companyId = await entrepriseCourante()
  const snapshot = await getDoc(doc(db, 'companies', companyId, 'cars', carId))
  return snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as Voiture) : null
}

export async function ajouterVoiture(donnees: NouvelleVoiture, fichier: File): Promise<Voiture> {
  const companyId = await entrepriseCourante()
  const plaque = donnees.immatriculation.trim().toUpperCase()
  const doublons = await getDocs(
    query(
      collection(db, 'companies', companyId, 'cars'),
      where('immatriculation', '==', plaque),
    ),
  )
  if (!doublons.empty) throw new Error('Cette immatriculation est déjà utilisée par un véhicule de votre compte.')

  const photo = await compresserPhoto(fichier)
  const photoData = await convertirEnDataUrl(photo)
  const voitureRef = doc(collection(db, 'companies', companyId, 'cars'))
  const voiture = {
    ...donnees,
    immatriculation: plaque,
    companyId,
    photoData,
    statut: 'disponible',
    createdAt: serverTimestamp(),
  }
  await setDoc(voitureRef, voiture)
  return { ...voiture, id: voitureRef.id } as Voiture
}
