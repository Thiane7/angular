export interface Patient {
  numeroPatient: string;
  nom: string;
  prenom: string;
  email?: string;
  telephone: string;
  adresse: string;
}

export interface RendezVous {
  id: number;
  specialite: string;
  date: string;
  heure: string;
  statut: 'En attente' | 'Acceptée' | 'Refusée' | 'Réalisé';
  patient: Patient;
}