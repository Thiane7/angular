
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SecurityService, User } from '../../../../../core/services/security.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
    currentUser: User | null = null;
    showUserMenu = false;

    stats = [
        { label: 'Demandes RV', val: 5, sub: '2 en attente', color: 'blue', icon: '📋' },
        { label: 'RV Acceptés', val: 3, sub: 'Confirmés', color: 'green', icon: '✅' },
        { label: 'RV Réalisés', val: 12, sub: 'Complétés', color: 'cyan', icon: '✔️' },
        { label: 'RV Annulés', val: 1, sub: 'Annulés', color: 'red', icon: '❌' }
    ];

    upcomingAppointment = {
        specialty: 'Cardiologie',
        doctor: 'Dr. Jean Dupont',
        date: 25,
        month: 'Jan',
        time: '14:30',
        status: 'Confirmé'
    };

    quickActions = [
        { icon: '⊕', label: 'Nouvelle Demande RV', action: 'newRequest' },
        { icon: '👤', label: 'Créer un Patient', action: 'createPatient' },
        { icon: '👥', label: 'Voir mes Patients', action: 'viewPatients' }
    ];

    constructor(
        private security: SecurityService,
        private router: Router
    ) {
        this.currentUser = this.security.getCurrentUser();
    }

    ngOnInit(): void {
        console.log('Dashboard patient:', this.currentUser);
    }

    toggleUserMenu(): void {
        this.showUserMenu = !this.showUserMenu;
    }

    logout(): void {
        this.security.logout();
        this.router.navigate(['/public/login']);
    }

    navigateTo(action: string): void {
        switch (action) {
            case 'newRequest':
                this.router.navigate(['/private/prendre-rdv']);
                break;
            case 'viewPatients':
                this.router.navigate(['/private/list-demande-rdv']);
                break;
            default:
                break;
        }
    }
}
