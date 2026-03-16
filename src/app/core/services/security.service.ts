import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
    id: string;
    email: string;
    nom: string;
    prenom: string;
    role: 'patient' | 'medecin' | 'secretaire';
    numeroPatient?: string;
    token?: string;
}

@Injectable({ providedIn: 'root' })
export class SecurityService {
    private currentUser = new BehaviorSubject<User | null>(this.getUserFromStorage());
    currentUser$ = this.currentUser.asObservable();

    private isConnected = new BehaviorSubject<boolean>(!!this.getUserFromStorage());
    isConnected$ = this.isConnected.asObservable();

    constructor() { }

    /**
     * Connexion utilisateur
     */
    login(email: string, password: string, role: string = 'patient'): Observable<User> {
        // Simulation d'une requête de connexion
        return new Observable(observer => {
            // Mock authentication - À remplacer par un appel API réel
            setTimeout(() => {
                // Extraire nom/prénom par défaut depuis l'email local-part si possible
                const local = email.split('@')[0] || 'utilisateur';
                let prenom = local.split('.')[0] || 'Utilisateur';
                let nom = local.split('.')[1] || 'Utilisateur';

                // Générer un numéro de patient déterministe à partir de l'email
                let _hash = 0;
                for (const ch of email) {
                    _hash = ((_hash << 5) - _hash) + ch.charCodeAt(0);
                    _hash |= 0; // keep in 32-bit int
                }
                const hash = Math.abs(_hash);
                let numeroPatient = 'PAT-' + (hash % 9000 + 1000);

                // Si des demandes existent dans localStorage pour ce nom/prénom, réutiliser leur numéro
                try {
                    const stored = localStorage.getItem('demandes');
                    if (stored) {
                        const demandes = JSON.parse(stored) as any[];
                        const found = demandes.find(d => d.patient && d.patient.nom?.toLowerCase() === nom.toLowerCase() && d.patient.prenom?.toLowerCase() === prenom.toLowerCase());
                        if (found && found.patient.numeroPatient) {
                            numeroPatient = found.patient.numeroPatient;
                        }
                    }
                } catch (e) {
                    // ignore parse errors
                }

                const user: User = {
                    id: Math.random().toString(),
                    email: email,
                    nom: nom,
                    prenom: prenom,
                    role: role as 'patient' | 'medecin' | 'secretaire',
                    numeroPatient,
                    token: 'mock-jwt-token-' + Date.now()
                };

                this.setCurrentUser(user);
                observer.next(user);
                observer.complete();
            }, 500);
        });
    }

    /**
     * Enregistrement d'un nouvel utilisateur
     */
    register(userData: any): Observable<User> {
        return new Observable(observer => {
            // Mock registration - À remplacer par un appel API réel
            setTimeout(() => {
                // Générer un numeroPatient déterministe basé sur l'email
                const email = (userData.email || '').toString();
                let _hash = 0;
                for (const ch of email) {
                    _hash = ((_hash << 5) - _hash) + ch.charCodeAt(0);
                    _hash |= 0;
                }
                const hash = Math.abs(_hash);
                let numeroPatient = 'PAT-' + (hash % 9000 + 1000);

                // Si des demandes existent pour ce nom/prénom, réutiliser leur numéro
                try {
                    const stored = localStorage.getItem('demandes');
                    if (stored) {
                        const demandes = JSON.parse(stored) as any[];
                        const found = demandes.find(d => d.patient && d.patient.nom?.toLowerCase() === userData.nom?.toLowerCase() && d.patient.prenom?.toLowerCase() === userData.prenom?.toLowerCase());
                        if (found && found.patient.numeroPatient) {
                            numeroPatient = found.patient.numeroPatient;
                        }
                    }
                } catch (e) { }

                const user: User = {
                    id: Math.random().toString(),
                    email: userData.email,
                    nom: userData.nom,
                    prenom: userData.prenom,
                    role: 'patient',
                    numeroPatient,
                    token: 'mock-jwt-token-' + Date.now()
                };

                this.setCurrentUser(user);
                observer.next(user);
                observer.complete();
            }, 500);
        });
    }

    /**
     * Déconnexion
     */
    logout(): void {
        localStorage.removeItem('currentUser');
        this.currentUser.next(null);
        this.isConnected.next(false);
    }

    /**
     * Obtenir l'utilisateur actuellement connecté
     */
    getCurrentUser(): User | null {
        return this.currentUser.value;
    }

    /**
     * Vérifier si l'utilisateur est connecté
     */
    isAuthenticated(): boolean {
        return !!this.currentUser.value;
    }

    /**
     * Vérifier si l'utilisateur a un rôle spécifique
     */
    hasRole(role: string): boolean {
        return this.currentUser.value?.role === role;
    }

    /**
     * Obtenir le token de l'utilisateur
     */
    getToken(): string | null {
        return this.currentUser.value?.token || null;
    }

    private setCurrentUser(user: User): void {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser.next(user);
        this.isConnected.next(true);
    }

    private getUserFromStorage(): User | null {
        try {
            const userData = localStorage.getItem('currentUser');
            return userData ? JSON.parse(userData) : null;
        } catch (e) {
            return null;
        }
    }
}
