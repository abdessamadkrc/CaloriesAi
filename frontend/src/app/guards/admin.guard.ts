import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AdminGuard implements CanActivate {

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    canActivate(): boolean | UrlTree {
        if (this.authService.isAuthenticated() && this.authService.isAdmin()) {
            return true;
        }

        // Redirect to analyze page if not admin (or login if not authenticated)
        if (this.authService.isAuthenticated()) {
            return this.router.createUrlTree(['/analyze']);
        }
        return this.router.createUrlTree(['/login']);
    }
}
