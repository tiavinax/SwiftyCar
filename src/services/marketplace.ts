import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

import { utilisateurCourant } from '@/auth';
import { db } from '@/firebase';
import { enregistrerCache, lireCache } from '@/services/cacheLocal';
import type { Devis, Demande } from '@/types';

async function uid(): Promise<string> {
  const user = await utilisateurCourant();
  if (!user) throw new Error('Connectez-vous pour continuer.');
  return user.uid;
}

async function mettreEnCache<T extends { id: string }>(userId: string, scope: string, items: T[]): Promise<void> {
  try {
    await enregistrerCache(userId, scope, items);
  } catch (error) {
    console.warn('Cache SQLite indisponible.', error);
  }
}

export interface NouvelleDemande extends Omit<Demande, 'id' | 'clientId' | 'status' | 'createdAt'> {
  telephone: string;
  moyenPrefere: string;
}

export async function publierDemande(input: NouvelleDemande): Promise<string> {
  const clientId = await uid();
  const today = new Date().toISOString().slice(0, 10);
  if (input.dateDebut < today || input.dateFin < input.dateDebut) throw new Error('Vérifiez les dates du trajet.');
  if (!Number.isInteger(input.personnes) || input.personnes < 1)
    throw new Error('Le nombre de personnes doit être au moins 1.');
  if (input.budget != null && (!Number.isInteger(input.budget) || input.budget < 0))
    throw new Error('Le budget doit être un montant entier en Ariary.');
  const requestRef = doc(collection(db, 'requests'));
  const { telephone, moyenPrefere, ...details } = input;
  const batch = writeBatch(db);
  batch.set(requestRef, { ...details, clientId, status: 'open', createdAt: serverTimestamp() });
  batch.set(doc(db, 'privateContacts', requestRef.id), { clientId, telephone: telephone.trim(), moyenPrefere });
  await batch.commit();
  return requestRef.id;
}

export async function mesDemandes(): Promise<Demande[]> {
  const clientId = await uid();
  try {
    const snap = await getDocs(query(collection(db, 'requests'), where('clientId', '==', clientId)));
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }) as Demande)
      .sort((a, b) => b.dateDebut.localeCompare(a.dateDebut));
    await mettreEnCache(clientId, 'my-requests', items);
    return items;
  } catch {
    return lireCache<Demande>(clientId, 'my-requests');
  }
}

export async function demandesOuvertes(): Promise<Demande[]> {
  const entrepriseId = await uid();
  try {
    const snap = await getDocs(query(collection(db, 'requests'), where('status', '==', 'open')));
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }) as Demande)
      .sort((a, b) => a.dateDebut.localeCompare(b.dateDebut));
    await mettreEnCache(entrepriseId, 'open-requests', items);
    return items;
  } catch {
    return lireCache<Demande>(entrepriseId, 'open-requests');
  }
}

export type NouveauDevis = Omit<Devis, 'id' | 'clientId' | 'entrepriseId' | 'entrepriseNom' | 'status'>;
export async function envoyerDevis(input: NouveauDevis): Promise<void> {
  const entrepriseId = await uid();
  const [demandeSnap, entrepriseSnap] = await Promise.all([
    getDoc(doc(db, 'requests', input.demandeId)),
    getDoc(doc(db, 'companies', entrepriseId)),
  ]);
  if (!demandeSnap.exists() || demandeSnap.data().status !== 'open') throw new Error('Cette demande est fermée.');
  if (!entrepriseSnap.exists() || entrepriseSnap.data().status !== 'approved')
    throw new Error('Votre entreprise doit être validée.');
  const demande = demandeSnap.data();
  const id = `${input.demandeId}_${entrepriseId}`;
  const ref = doc(db, 'quotes', id);
  if ((await getDoc(ref)).exists()) throw new Error('Vous avez déjà répondu à cette demande.');
  if (!Number.isInteger(input.prixTotal) || input.prixTotal < 1)
    throw new Error('Le prix doit être un montant entier en Ariary.');
  await setDoc(ref, {
    ...input,
    clientId: demande.clientId,
    entrepriseId,
    entrepriseNom: entrepriseSnap.data().nom,
    status: 'sent',
    createdAt: serverTimestamp(),
  });
}

export async function devisDeDemande(demandeId: string): Promise<Devis[]> {
  const userId = await uid();
  const scope = `request-quotes:${demandeId}`;
  try {
    const snap = await getDocs(query(collection(db, 'quotes'), where('demandeId', '==', demandeId)));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Devis);
    await mettreEnCache(userId, scope, items);
    return items;
  } catch {
    return lireCache<Devis>(userId, scope);
  }
}

export async function mesDevis(): Promise<Devis[]> {
  const entrepriseId = await uid();
  try {
    const snap = await getDocs(query(collection(db, 'quotes'), where('entrepriseId', '==', entrepriseId)));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Devis);
    await mettreEnCache(entrepriseId, 'my-quotes', items);
    return items;
  } catch {
    return lireCache<Devis>(entrepriseId, 'my-quotes');
  }
}

export async function deciderDevis(id: string, decision: 'accepted' | 'rejected'): Promise<void> {
  const clientId = await uid();
  const quoteRef = doc(db, 'quotes', id);
  if (decision === 'rejected') {
    const snap = await getDoc(quoteRef);
    if (!snap.exists() || snap.data().clientId !== clientId || snap.data().status !== 'sent')
      throw new Error('Ce devis n’est plus disponible.');
    await updateDoc(quoteRef, { status: 'rejected' });
    return;
  }
  await runTransaction(db, async (transaction) => {
    const quoteSnap = await transaction.get(quoteRef);
    if (!quoteSnap.exists() || quoteSnap.data().clientId !== clientId || quoteSnap.data().status !== 'sent')
      throw new Error('Ce devis n’est plus disponible.');
    const quote = quoteSnap.data();
    const requestRef = doc(db, 'requests', quote.demandeId);
    const contactRef = doc(db, 'privateContacts', quote.demandeId);
    const [requestSnap, contactSnap] = await Promise.all([transaction.get(requestRef), transaction.get(contactRef)]);
    if (!requestSnap.exists() || requestSnap.data().status !== 'open' || !contactSnap.exists())
      throw new Error('Cette demande a déjà été attribuée.');
    transaction.update(requestRef, { status: 'awarded', acceptedQuoteId: id });
    transaction.update(contactRef, { chosenCompanyId: quote.entrepriseId });
    transaction.update(quoteRef, { status: 'accepted' });
  });
}

export async function contactDemandeAcceptee(
  requestId: string,
): Promise<{ telephone: string; moyenPrefere: string } | null> {
  const entrepriseId = await uid();
  const snapshot = await getDoc(doc(db, 'privateContacts', requestId));
  if (!snapshot.exists() || snapshot.data().chosenCompanyId !== entrepriseId) return null;
  return { telephone: snapshot.data().telephone, moyenPrefere: snapshot.data().moyenPrefere };
}
