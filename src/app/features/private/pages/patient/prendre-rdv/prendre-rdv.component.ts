import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RendezVous } from '../../../../../core/models/user.model';
import { RendezvousService } from '../../../../../core/services/rendezvous.service';
import { SecurityService } from '../../../../../core/services/security.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-prendre-rdv',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule],
    templateUrl: './prendre-rdv.component.html',
    styleUrls: ['./prendre-rdv.component.css']
})
export class PrendreRdvComponent {
    rdvForm: FormGroup;
    specialites: string[] = [
        'Cardiologue',
        'Dentiste',
        'Ophtalmologue',
        'Dermatologie',
        'Médecin Généraliste',
        'Pneumologue',
        'Gastro-entérologue',
        'Neurologue',
        'Orthopédiste',
        'Psychologue',
        'Gynécologue',
        'Pédiatre',
        'Rhumatologue',
        'Urologue'
    ];

    constructor(private fb: FormBuilder,
        private rdvService: RendezvousService,
        private security: SecurityService,
        private router: Router) {
        this.rdvForm = this.fb.group({
            patientId: ['', Validators.required],
            specialite: ['', Validators.required],
            date: ['', Validators.required],
            heure: ['', Validators.required],
            motif: ['', [Validators.required, Validators.minLength(10)]]
        });
        const user = this.security.getCurrentUser();
        if (user?.numeroPatient) {
            this.rdvForm.patchValue({ patientId: user.numeroPatient });
        }
    }

    submit() {
        if (this.rdvForm.valid) {
            const user = this.security.getCurrentUser();
            const form = this.rdvForm.value;

            // Créer l'objet rendez-vous avec tous les champs validés
            const rdv: RendezVous = {
                id: 0, // Sera calculé par le service
                specialite: form.specialite,
                date: form.date,
                heure: form.heure,
                statut: 'En attente',
                patient: {
                    numeroPatient: form.patientId,
                    nom: user?.nom || 'N/A',
                    prenom: user?.prenom || 'N/A',
                    email: user?.email,
                    telephone: '',
                    adresse: ''
                }
            };

            // Ajouter la demande et rediriger
            this.rdvService.add(rdv);
            console.log('Demande de RV créée avec succès');

            // Rediriger vers la liste des demandes
            this.router.navigate(['/private/list-demande-rdv']);
        }
    }

    /**
     * Annuler la création et retourner à la liste
     */
    annuler() {
        this.router.navigate(['/private/list-demande-rdv']);
    }
}