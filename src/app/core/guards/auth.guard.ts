import { inject } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { SecurityService } from '../services/security.service';

export const authGuard: CanActivateFn = (route, state) => {
    const security = inject(SecurityService);
    const router = inject(Router);

    if (security.isAuthenticated()) {
        const requiredRoles = route.data['roles'] as string[];
        if (requiredRoles && !requiredRoles.some(r => security.hasRole(r))) {
            router.navigate(['/public/login']);
            return false;
        }
        return true;
    }

    router.navigate(['/public/login'], { queryParams: { returnUrl: state.url } });
    return false;
};
