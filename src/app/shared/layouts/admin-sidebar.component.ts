import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { SecurityService, User } from '../../core/services/security.service';

@Component({
    selector: 'app-admin-sidebar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './admin-sidebar.component.html',
    styleUrls: ['./admin-sidebar.component.css']
})
export class AdminSidebarComponent implements OnInit {
    currentUser: User | null = null;
    showUserMenu = false;

    constructor(
        private security: SecurityService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.currentUser = this.security.getCurrentUser();
    }

    toggleUserMenu() {
        this.showUserMenu = !this.showUserMenu;
    }

    logout() {
        this.security.logout();
        this.router.navigate(['/public/login']);
    }
}
