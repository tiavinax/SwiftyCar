export interface Voiture {
  id: string
  marque: string
  modele: string
  prixParJour: number
  image?: string
  disponible: boolean
}
export interface Reservation {
  id: string
  userId: string
  carId: string
  carNom: string
  dateDebut: string
  dateFin: string
  statut: string
}