import { Routes } from '@angular/router';

// Importation des composants (Assurez-vous que les chemins correspondent à vos fichiers)
import { LoginComponent } from './features/public/auth/login/login.component';
import { RegisterComponent } from './features/public/auth/register/register.component';
import { DashboardComponent } from './features/private/pages/patient/dashboard/dashboard.component';
import { MesDemandesComponent } from './features/private/pages/patient/mes-demandes/mes-demandes.component';
import { PrendreRdvComponent } from './features/private/pages/patient/prendre-rdv/prendre-rdv.component';
import { SecretaireDemandesComponent } from './features/admin/pages/secretaire-demandes/secretaire-demandes.component';
import { authGuard } from './core/guards/auth.guard';
import { PrivateLayoutComponent } from './shared/layouts/private-layout.component';
import { AdminLayoutComponent } from './shared/layouts/admin-layout.component';

export const routes: Routes = [
    // 1. Routes Publiques
    {
        path: 'public/register',
        component: RegisterComponent
    },
    {
        path: 'public/login',
        component: LoginComponent
    },

    // 2. Routes Privées (Accessibles après connexion - Patients)
    {
        path: 'private',
        canActivate: [authGuard],
        data: { roles: ['patient'] },
        component: PrivateLayoutComponent,
        children: [
            {
                path: 'dashbord',
                component: DashboardComponent
            },
            {
                path: 'list-demande-rdv',
                component: MesDemandesComponent
            },
            {
                path: 'prendre-rdv',
                component: PrendreRdvComponent
            },
            // Redirection par défaut à l'intérieur de private
            { path: '', redirectTo: 'dashbord', pathMatch: 'full' }
        ]
    },

    // 3. Routes Admin (Accessibles après connexion - Secrétaires)
    {
        path: 'admin',
        canActivate: [authGuard],
        data: { roles: ['secretaire'] },
        component: AdminLayoutComponent,
        children: [
            {
                path: 'demandes',
                component: SecretaireDemandesComponent
            },
            // Redirection par défaut à l'intérieur d'admin
            { path: '', redirectTo: 'demandes', pathMatch: 'full' }
        ]
    },

    // 4. Redirection par défaut (quand on arrive sur le site)
    {
        path: '',
        redirectTo: '/public/login',
        pathMatch: 'full'
    },

    // 5. Page 404 (Optionnel : si l'URL n'existe pas)
    {
        path: '**',
        redirectTo: '/public/login'
    }
];