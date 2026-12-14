import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { collection, onSnapshot, query, where, type Unsubscribe } from 'firebase/firestore';

import { utilisateurCourant } from '@/auth';
import { db } from '@/firebase';

export async function ecouterNouveauxDevis(callback: (message: string) => void): Promise<Unsubscribe | undefined> {
  const user = await utilisateurCourant();
  if (!user) return;
  let initialSnapshot = true;
  return onSnapshot(query(collection(db, 'quotes'), where('clientId', '==', user.uid)), (snapshot) => {
    if (initialSnapshot) {
      initialSnapshot = false;
      return;
    }
    for (const change of snapshot.docChanges()) {
      if (change.type !== 'added') continue;
      const data = change.doc.data();
      callback(`Nouveau devis de ${data.entrepriseNom}`);
      void afficherNotification(`Nouveau devis de ${data.entrepriseNom}`);
    }
  });
}

export async function notifierDevisAccepte(entrepriseNom: string): Promise<void> {
  await afficherNotification(`Votre devis a été accepté par ${entrepriseNom}.`);
}
export async function notifierReservation(nomVoiture: string): Promise<void> {
  await afficherNotification(`Réservation confirmée : ${nomVoiture}`);
}
export async function notifierAjoutVoiture(nomVoiture: string): Promise<void> {
  await afficherNotification(`${nomVoiture} a été ajoutée à votre flotte.`);
}

async function afficherNotification(message: string): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const permission = await LocalNotifications.requestPermissions();
    if (permission.display !== 'granted') return;
    await LocalNotifications.schedule({
      notifications: [{ id: Date.now() % 2147483647, title: 'SwiftyCar', body: message }],
    });
  } catch (error) {
    console.error('Notification impossible', error);
  }
}

export async function ecouterDevisAcceptes(callback: (message: string) => void): Promise<Unsubscribe | undefined> {
  const user = await utilisateurCourant();
  if (!user) return;
  let initialSnapshot = true;
  return onSnapshot(query(collection(db, 'quotes'), where('entrepriseId', '==', user.uid)), (snapshot) => {
    if (initialSnapshot) {
      initialSnapshot = false;
      return;
    }
    for (const change of snapshot.docChanges()) {
      if (change.type !== 'modified' || change.doc.data().status !== 'accepted') continue;
      const message = 'Votre devis a été accepté.';
      callback(message);
      void afficherNotification(message);
    }
  });
}
