import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RendezVous } from '../../../../../core/models/user.model';
import { RendezvousService } from '../../../../../core/services/rendezvous.service';
import { SecurityService } from '../../../../../core/services/security.service';

@Component({
    selector: 'app-mes-demandes',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './mes-demandes.component.html',
    styleUrls: ['./mes-demandes.component.css']
})
export class MesDemandesComponent implements OnInit {
    demandes: RendezVous[] = [];
    demandesFiltrees: RendezVous[] = [];

    // Pagination
    pageSize = 5;
    currentPage = 1;

    // Filtres
    filtreStatut: string = '';
    filtreSpecialite: string = '';

    // Listes pour les dropdowns
    statuts: string[] = [];
    specialites: string[] = [];

    constructor(
        private rdvService: RendezvousService,
        private security: SecurityService,
        private router: Router
    ) { }

    ngOnInit() {
        const user = this.security.getCurrentUser();
        if (user) {
            // Charger toutes les demandes et filtrer localement pour matcher plusieurs stratégies
            const all = this.rdvService.getAll();
            this.demandes = all.filter((d: RendezVous) => {
                const p = d.patient || {} as any;
                const matchNumero = user.numeroPatient && p.numeroPatient === user.numeroPatient;
                const matchEmail = user.email && p.email === user.email;
                const matchName = p.nom && p.prenom && user.nom && user.prenom && p.nom.toLowerCase() === user.nom.toLowerCase() && p.prenom.toLowerCase() === user.prenom.toLowerCase();
                return !!(matchNumero || matchEmail || matchName);
            });
        } else {
            this.demandes = [];
        }

        // Initialiser les listes de filtres
        this.extraireStatuts();
        this.extraireSpecialites();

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
     * Appliquer les filtres
     */
    appliquerFiltres() {
        this.demandesFiltrees = this.demandes.filter(d => {
            const correspondStatut = !this.filtreStatut || d.statut === this.filtreStatut;
            const correspondSpecialite = !this.filtreSpecialite || d.specialite === this.filtreSpecialite;
            return correspondStatut && correspondSpecialite;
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
     * Naviguer vers la page de création d'une nouvelle demande
     */
    novaelleDemande() {
        this.router.navigate(['/private/prendre-rdv']);
    }
}
