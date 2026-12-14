import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';

import { auth, db } from '@/firebase';

export interface NouveauCompte {
  email: string;
  motDePasse: string;
  role: 'client' | 'company';
  entreprise?: { nom: string; type: 'agence' | 'particulier'; ville: string; telephone: string };
}

export async function creerCompte(input: NouveauCompte): Promise<void> {
  const credential = await createUserWithEmailAndPassword(auth, input.email.trim(), input.motDePasse);
  const uid = credential.user.uid;
  const batch = writeBatch(db);
  batch.set(doc(db, 'users', uid), {
    email: credential.user.email ?? '',
    role: input.role,
    ...(input.role === 'company' ? { companyId: uid } : {}),
  });
  if (input.role === 'company' && input.entreprise) {
    batch.set(doc(db, 'companies', uid), {
      ...input.entreprise,
      ownerId: uid,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    batch.set(doc(db, 'publicCompanies', uid), { ...input.entreprise, ownerId: uid });
  }
  await batch.commit();
}
