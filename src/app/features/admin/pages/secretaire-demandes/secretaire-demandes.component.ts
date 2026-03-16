import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RendezVous } from '../../../../core/models/user.model';
import { RendezvousService } from '../../../../core/services/rendezvous.service';

@Component({
    selector: 'app-secretaire-demandes',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './secretaire-demandes.component.html',
    styleUrls: ['./secretaire-demandes.component.css']
})
export class SecretaireDemandesComponent implements OnInit {
    demandes: RendezVous[] = [];
    demandesFiltrees: RendezVous[] = [];

    // Pagination
    pageSize = 10;
    currentPage = 1;

    // Filtres
    filtreStatut: string = '';
    filtreSpecialite: string = '';
    filtrePatient: string = '';

    // Listes pour les dropdowns
    statuts: string[] = [];
    specialites: string[] = [];
    patients: string[] = [];

    constructor(
        private rdvService: RendezvousService
    ) { }

    ngOnInit() {
        // Charger toutes les demandes
        this.demandes = this.rdvService.getAll();

        // Initialiser les listes de filtres
        this.extraireStatuts();
        this.extraireSpecialites();
        this.extrairePatients();

        // Initialiser l'affichage
        this.appliquerFiltres();
    }

    /**
     * Extraire les statuts uniques des demandes
     */
    extraireStatuts() {
        const statsSet = new Set<string>();
        this.demandes.forEach(d => statsSet.add(d.statut));
        this.statuts = Array.from(statsSet).sort();
    }

    /**
     * Extraire les spécialités uniques des demandes
     */
    extraireSpecialites() {
        const specialitesSet = new Set<string>();
        this.demandes.forEach(d => specialitesSet.add(d.specialite));
        this.specialites = Array.from(specialitesSet).sort();
    }

    /**
     * Extraire les patients uniques
     */
    extrairePatients() {
        const patientsSet = new Set<string>();
        this.demandes.forEach(d => {
            if (d.patient) {
                patientsSet.add(`${d.patient.prenom} ${d.patient.nom}`);
            }
        });
        this.patients = Array.from(patientsSet).sort();
    }

    /**
     * Appliquer les filtres
     */
    appliquerFiltres() {
        this.demandesFiltrees = this.demandes.filter(d => {
            const correspondStatut = !this.filtreStatut || d.statut === this.filtreStatut;
            const correspondSpecialite = !this.filtreSpecialite || d.specialite === this.filtreSpecialite;
            const correspondPatient = !this.filtrePatient || 
                (d.patient && `${d.patient.prenom} ${d.patient.nom}` === this.filtrePatient);
            return correspondStatut && correspondSpecialite && correspondPatient;
        });
        // reset pagination lorsque les filtres changent
        this.currentPage = 1;
    }

    get totalPages(): number {
        return Math.max(1, Math.ceil(this.demandesFiltrees.length / this.pageSize));
    }

    get paginatedDemandes(): RendezVous[] {
        const start = (this.currentPage - 1) * this.pageSize;
        return this.demandesFiltrees.slice(start, start + this.pageSize);
    }

    /** Retourne un tableau de numéros de page pour *ngFor */
    get pages(): number[] {
        return Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }

    goToPage(page: number) {
        if (page < 1) page = 1;
        if (page > this.totalPages) page = this.totalPages;
        this.currentPage = page;
    }

    prevPage() { this.goToPage(this.currentPage - 1); }
    nextPage() { this.goToPage(this.currentPage + 1); }

    /**
     * Gérer le changement de filtre statut
     */
    onFiltreStatutChange(event: Event) {
        const select = event.target as HTMLSelectElement;
        this.filtreStatut = select.value;
        this.appliquerFiltres();
    }

    /**
     * Gérer le changement de filtre spécialité
     */
    onFiltreSpecialiteChange(event: Event) {
        const select = event.target as HTMLSelectElement;
        this.filtreSpecialite = select.value;
        this.appliquerFiltres();
    }

    /**
     * Gérer le changement de filtre patient
     */
    onFiltrePatientChange(event: Event) {
        const select = event.target as HTMLSelectElement;
        this.filtrePatient = select.value;
        this.appliquerFiltres();
    }

    /**
     * Changer le statut d'une demande
     */
    changerStatut(demande: RendezVous, newStatut: string) {
        if (['En attente', 'Acceptée', 'Refusée', 'Réalisé'].includes(newStatut)) {
            demande.statut = newStatut as 'En attente' | 'Acceptée' | 'Refusée' | 'Réalisé';
            // Persister les changements via le service si nécessaire
            this.rdvService.update(demande);
        }
    }
}
