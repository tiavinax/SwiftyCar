import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore';

import { utilisateurCourant } from '@/auth';
import { db } from '@/firebase';

async function currentUid(): Promise<string> {
  const user = await utilisateurCourant();
  if (!user) throw new Error('Connectez-vous.');
  return user.uid;
}
export async function annulerDemande(id: string): Promise<void> {
  const uid = await currentUid();
  const ref = doc(db, 'requests', id);
  const snap = await getDoc(ref);
  if (!snap.exists() || snap.data().clientId !== uid || snap.data().status !== 'open')
    throw new Error('Cette demande ne peut plus être annulée.');
  await updateDoc(ref, { status: 'cancelled' });
}
export async function retirerDevis(id: string): Promise<void> {
  const uid = await currentUid();
  const ref = doc(db, 'quotes', id);
  const snap = await getDoc(ref);
  if (!snap.exists() || snap.data().entrepriseId !== uid || snap.data().status !== 'sent')
    throw new Error('Ce devis ne peut plus être retiré.');
  await updateDoc(ref, { status: 'withdrawn' });
}
export interface EntrepriseEnAttente {
  id: string;
  nom: string;
  ville: string;
  type: string;
}
export async function demandesValidation(): Promise<EntrepriseEnAttente[]> {
  const uid = await currentUid();
  const admin = await getDoc(doc(db, 'admins', uid));
  if (!admin.exists()) throw new Error('Accès réservé à l’administration.');
  const snap = await getDocs(query(collection(db, 'companies'), where('status', '==', 'pending')));
  return snap.docs.map((x) => ({ id: x.id, ...x.data() }) as EntrepriseEnAttente);
}
export async function validerEntreprise(id: string, decision: 'approved' | 'rejected', motif = ''): Promise<void> {
  const uid = await currentUid();
  if (!(await getDoc(doc(db, 'admins', uid))).exists()) throw new Error('Accès réservé à l’administration.');
  if (decision === 'rejected' && !motif.trim()) throw new Error('Un motif est obligatoire.');
  await updateDoc(doc(db, 'companies', id), {
    status: decision,
    ...(decision === 'rejected' ? { refusalReason: motif.trim() } : {}),
  });
  await setDoc(doc(collection(db, 'decisions')), {
    adminId: uid,
    companyId: id,
    type: 'company',
    decision,
    motif: motif.trim(),
    createdAt: serverTimestamp(),
  });
}
export async function publierAnnonce(data: {
  titre: string;
  description: string;
  prixParJour: number;
  ville: string;
}): Promise<string> {
  const uid = await currentUid();
  if (!Number.isInteger(data.prixParJour) || data.prixParJour <= 0)
    throw new Error('Le prix doit être un montant entier en Ariary.');
  const ref = doc(collection(db, 'announcements'));
  await setDoc(ref, { ...data, companyId: uid, status: 'pending', createdAt: serverTimestamp() });
  return ref.id;
}
export async function annoncesPubliques(): Promise<{ id: string; [key: string]: unknown }[]> {
  const snap = await getDocs(query(collection(db, 'announcements'), where('status', '==', 'approved')));
  return snap.docs.map((x) => ({ id: x.id, ...x.data() }));
}
export interface AnnonceEntreprise {
  id: string;
  titre: string;
  description: string;
  ville: string;
  prixParJour: number;
  status: string;
}
export async function mesAnnonces(): Promise<AnnonceEntreprise[]> {
  const uid = await currentUid();
  const snap = await getDocs(query(collection(db, 'announcements'), where('companyId', '==', uid)));
  return snap.docs.map((x) => ({ id: x.id, ...x.data() }) as AnnonceEntreprise);
}
export async function modererAnnonce(id: string, decision: 'approved' | 'rejected', motif = ''): Promise<void> {
  const uid = await currentUid();
  if (!(await getDoc(doc(db, 'admins', uid))).exists()) throw new Error('Accès réservé à l’administration.');
  if (decision === 'rejected' && !motif.trim()) throw new Error('Un motif est obligatoire.');
  await updateDoc(doc(db, 'announcements', id), {
    status: decision,
    ...(decision === 'rejected' ? { refusalReason: motif.trim() } : {}),
  });
  await setDoc(doc(collection(db, 'decisions')), {
    adminId: uid,
    targetId: id,
    type: 'announcement',
    decision,
    motif: motif.trim(),
    createdAt: serverTimestamp(),
  });
}
export async function poserQuestion(quoteId: string, text: string): Promise<void> {
  const uid = await currentUid();
  if (!text.trim() || text.length > 500) throw new Error('La question doit contenir de 1 à 500 caractères.');
  const quote = await getDoc(doc(db, 'quotes', quoteId));
  if (!quote.exists() || quote.data().clientId !== uid) throw new Error('Devis introuvable.');
  const ref = doc(db, 'messages', quoteId);
  if ((await getDoc(ref)).exists()) throw new Error('Une question a déjà été posée sur ce devis.');
  await setDoc(ref, {
    quoteId,
    demandeId: quote.data().demandeId,
    clientId: uid,
    entrepriseId: quote.data().entrepriseId,
    question: text.trim(),
    createdAt: serverTimestamp(),
  });
}
export async function repondreQuestion(quoteId: string, text: string): Promise<void> {
  const uid = await currentUid();
  const ref = doc(db, 'messages', quoteId);
  const snap = await getDoc(ref);
  if (!snap.exists() || snap.data().entrepriseId !== uid) throw new Error('Question introuvable.');
  if (!text.trim() || text.length > 500) throw new Error('La réponse doit contenir de 1 à 500 caractères.');
  await updateDoc(ref, { reponse: text.trim(), answeredAt: serverTimestamp() });
}

export async function annoncesEnAttente(): Promise<AnnonceEntreprise[]> {
  const user = await currentUid();
  if (!(await getDoc(doc(db, 'admins', user))).exists()) throw new Error('Accès réservé à l’administration.');
  const snapshot = await getDocs(query(collection(db, 'announcements'), where('status', '==', 'pending')));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as AnnonceEntreprise);
}

export async function statutEntreprise(): Promise<string> {
  const uid = await currentUid();
  const snapshot = await getDoc(doc(db, 'companies', uid));
  return snapshot.exists() ? String(snapshot.data().status ?? 'pending') : 'pending';
}

export interface EchangeDevis {
  question: string;
  reponse?: string;
}
export async function lireEchangeDevis(quoteId: string): Promise<EchangeDevis | null> {
  const user = await currentUid();
  const quote = await getDoc(doc(db, 'quotes', quoteId));
  if (!quote.exists() || ![quote.data().clientId, quote.data().entrepriseId].includes(user)) return null;
  const message = await getDoc(doc(db, 'messages', quoteId));
  return message.exists() ? (message.data() as EchangeDevis) : null;
}
