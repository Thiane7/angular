import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SecurityService, User } from './core/services/security.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'gestion-rendez_vous';
  private router = inject(Router);
  private security = inject(SecurityService);

  currentUser: User | null = null;
  showUserMenu = false;

  ngOnInit() {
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

