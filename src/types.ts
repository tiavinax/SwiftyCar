export type Role = 'client' | 'company';
export type CompanyStatus = 'pending' | 'approved' | 'rejected';
export type RequestStatus = 'open' | 'awarded' | 'cancelled' | 'expired';
export type QuoteStatus = 'sent' | 'accepted' | 'rejected' | 'withdrawn';

export interface UserProfile {
  id: string;
  email: string;
  role: Role;
  companyId?: string;
}
export interface Company {
  id: string;
  ownerId: string;
  nom: string;
  type: 'particulier' | 'agence';
  ville: string;
  telephone: string;
  status: CompanyStatus;
  refusalReason?: string;
}
export interface Demande {
  id: string;
  clientId: string;
  depart: string;
  destination: string;
  dateDebut: string;
  dateFin: string;
  personnes: number;
  typeVoiture: string;
  chauffeur: boolean;
  budget?: number;
  conditions: string;
  status: RequestStatus;
  createdAt?: unknown;
}
export interface Vehicule {
  id: string;
  companyId: string;
  marque: string;
  modele: string;
  places: number;
  type: string;
  photoData: string;
}
export interface Devis {
  id: string;
  demandeId: string;
  clientId: string;
  entrepriseId: string;
  entrepriseNom: string;
  vehiculeId: string;
  vehiculeNom: string;
  photoData: string;
  prixTotal: number;
  carburant: string;
  kilometrage: number;
  caution?: number;
  chauffeur: boolean;
  conditions: string;
  validite: string;
  status: QuoteStatus;
}

// Types de compatibilité pour les écrans historiques conservés dans le dépôt.
export interface Voiture {
  id: string;
  companyId?: string;
  marque: string;
  modele: string;
  annee: number;
  immatriculation: string;
  prixParJour: number;
  places: number;
  transmission: 'manuelle' | 'automatique';
  carburant: 'essence' | 'diesel' | 'hybride' | 'electrique';
  kilometrage: number;
  photoData: string;
  statut: 'disponible' | 'louee' | 'maintenance';
  createdAt?: unknown;
  image?: string;
  disponible?: boolean;
  photoUrl?: string;
  photoPath?: string;
}
export interface Reservation {
  id: string;
  userId: string;
  carId: string;
  carNom: string;
  dateDebut: string;
  dateFin: string;
  statut: string;
}
