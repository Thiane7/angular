import { Injectable } from '@angular/core';
import { RendezVous } from '../models/user.model';
import { DEMANDES_MOCK } from '../../mocks/demande.mock';

@Injectable({ providedIn: 'root' })
export class RendezvousService {
    private storageKey = 'demandes';
    private demandes: RendezVous[] = [];

    constructor() {
        this.initializeData();
    }

    /**
     * Initialiser les données - charger du localStorage ou utiliser les données de mock
     */
    private initializeData() {
        const stored = localStorage.getItem(this.storageKey);

        if (stored) {
            try {
                this.demandes = JSON.parse(stored);
            } catch (e) {
                // Si localStorage est corrompu, restaurer les données de mock
                console.warn('localStorage corrompu, restauration des données de mock');
                this.demandes = DEMANDES_MOCK.slice();
                this.save();
            }
        } else {
            // Au premier démarrage, initialiser avec les données de mock
            this.demandes = DEMANDES_MOCK.slice();
            this.save();
        }
    }

    private save() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.demandes));
    }

    getAll(): RendezVous[] {
        return this.demandes.slice();
    }

    getByPatientNumero(numero: string): RendezVous[] {
        // Match by numeroPatient or by patient email for more robust identification
        return this.demandes.filter(d => d.patient.numeroPatient === numero || (d.patient.email && d.patient.email === numero));
    }

    add(rdv: RendezVous): RendezVous {
        // Calculer le prochain ID en fonction des demandes existantes
        const maxId = this.demandes.reduce((max, r) => Math.max(max, r.id), 0);
        rdv.id = maxId + 1;

        // Ajouter la nouvelle demande au tableau
        this.demandes.push(rdv);

        // Sauvegarder dans localStorage
        this.save();

        console.log('Nouvelle demande ajoutée avec ID:', rdv.id);
        console.log('Nombre total de demandes:', this.demandes.length);

        return rdv;
    }

    /**
     * Mettre à jour une demande existante
     */
    update(rdv: RendezVous): RendezVous {
        const index = this.demandes.findIndex(d => d.id === rdv.id);
        if (index !== -1) {
            this.demandes[index] = rdv;
            this.save();
            console.log('Demande modifiée avec ID:', rdv.id);
        }
        return rdv;
    }

    /**
     * Réinitialiser les données (utile pour les tests)
     */
    reset() {
        this.demandes = DEMANDES_MOCK.slice();
        this.save();
    }
}

