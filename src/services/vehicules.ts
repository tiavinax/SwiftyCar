import { collection, doc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';

import { utilisateurCourant } from '@/auth';
import { db } from '@/firebase';
import type { Vehicule } from '@/types';

export async function mesVehicules(): Promise<Vehicule[]> {
  const user = await utilisateurCourant();
  if (!user) throw new Error('Connectez-vous pour continuer.');
  const snapshot = await getDocs(collection(db, 'companies', user.uid, 'vehicles'));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as Vehicule);
}

export interface NouveauVehicule {
  marque: string;
  modele: string;
  places: number;
  type: string;
}

const taillePhotoMax = 200 * 1024;

async function photoCompressee(fichier: File): Promise<string> {
  if (!fichier.type.startsWith('image/')) throw new Error('Choisissez une image.');
  const image = await createImageBitmap(fichier);
  const facteur = Math.min(1, 800 / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * facteur);
  canvas.height = Math.round(image.height * facteur);
  const contexte = canvas.getContext('2d');
  if (!contexte) throw new Error('Compression impossible.');
  contexte.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  for (const qualite of [0.85, 0.7, 0.55, 0.4, 0.25]) {
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', qualite));
    if (blob && blob.size <= taillePhotoMax) {
      return new Promise((resolve, reject) => {
        const lecteur = new FileReader();
        lecteur.onload = () => resolve(String(lecteur.result));
        lecteur.onerror = () => reject(new Error('Lecture de photo impossible.'));
        lecteur.readAsDataURL(blob);
      });
    }
  }
  throw new Error('Photo trop lourde après compression. Choisissez une image plus petite.');
}

export async function ajouterVehicule(donnees: NouveauVehicule, fichier: File): Promise<void> {
  const user = await utilisateurCourant();
  if (!user) throw new Error('Connectez-vous pour continuer.');
  const photoData = await photoCompressee(fichier);
  await setDoc(doc(collection(db, 'companies', user.uid, 'vehicles')), {
    ...donnees,
    marque: donnees.marque.trim(),
    modele: donnees.modele.trim(),
    companyId: user.uid,
    photoData,
    createdAt: serverTimestamp(),
  });
}
