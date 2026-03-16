import { RendezVous } from '../core/models/user.model';

export const DEMANDES_MOCK: RendezVous[] = [
  {
    id: 1, specialite: 'Cardiologue', date: '2026-01-25', heure: '14:30', statut: 'En attente',
    patient: { numeroPatient: 'PAT-001', nom: 'Dupont', prenom: 'Jean', email: 'jean.dupont@example.com', telephone: '+221 77...', adresse: 'Dakar' }
  },
  {
    id: 2, specialite: 'Médecin Généraliste', date: '2026-01-22', heure: '10:00', statut: 'Acceptée',
    patient: { numeroPatient: 'PAT-002', nom: 'Martin', prenom: 'Marie', email: 'marie.martin@example.com', telephone: '+221 78...', adresse: 'Saint-Louis' }
  },
  {
    id: 3, specialite: 'Dentiste', date: '2026-02-01', heure: '09:00', statut: 'En attente',
    patient: { numeroPatient: 'PAT-003', nom: 'Gueye', prenom: 'Thiane', email: 'thiane.gueye@example.com', telephone: '+221 76...', adresse: 'Dakar' }
  },
  {
    id: 4, specialite: 'Cardiologue', date: '2026-02-05', heure: '15:30', statut: 'Acceptée',
    patient: { numeroPatient: 'PAT-003', nom: 'Gueye', prenom: 'Thiane', email: 'thiane.gueye@example.com', telephone: '+221 76...', adresse: 'Dakar' }
  },
  {
    id: 5, specialite: 'Ophtalmologue', date: '2026-01-28', heure: '11:00', statut: 'Refusée',
    patient: { numeroPatient: 'PAT-003', nom: 'Gueye', prenom: 'Thiane', email: 'thiane.gueye@example.com', telephone: '+221 76...', adresse: 'Dakar' }
  },
  {
    id: 6, specialite: 'Dermatologie', date: '2026-02-10', heure: '13:00', statut: 'Réalisé',
    patient: { numeroPatient: 'PAT-003', nom: 'Gueye', prenom: 'Thiane', email: 'thiane.gueye@example.com', telephone: '+221 76...', adresse: 'Dakar' }
  }
];