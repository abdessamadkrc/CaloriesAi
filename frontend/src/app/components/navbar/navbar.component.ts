import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-navbar',
    template: `
        <nav class="navbar" *ngIf="authService.isAuthenticated()">
            <div class="nav-brand">🍽️ Food Analyzer</div>
            <div class="nav-links">
                <a routerLink="/home" routerLinkActive="active">🏠 Home</a>
                <a routerLink="/analyze" routerLinkActive="active">📸 Analyze</a>
                <a routerLink="/history" routerLinkActive="active">📊 History</a>
                <a routerLink="/admin" routerLinkActive="active" *ngIf="isAdmin()" class="admin-link">👑 Admin</a>
            </div>
            <div class="nav-user">
                <span class="username">{{ getUsername() }}</span>
                <span class="role-badge" *ngIf="isAdmin()">ADMIN</span>
                <button class="logout-btn" (click)="logout()">Logout</button>
            </div>
        </nav>
    `,
    styles: [`
        .navbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 15px 30px;
            color: white;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .nav-brand {
            font-size: 20px;
            font-weight: bold;
        }
        .nav-links {
            display: flex;
            gap: 25px;
        }
        .nav-links a {
            color: white;
            text-decoration: none;
            padding: 8px 15px;
            border-radius: 20px;
            transition: background 0.3s;
        }
        .nav-links a:hover, .nav-links a.active {
            background: rgba(255,255,255,0.2);
        }
        .admin-link {
            background: rgba(255, 215, 0, 0.3);
        }
        .nav-user {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .username {
            opacity: 0.9;
        }
        .role-badge {
            background: #ffd700;
            color: #333;
            padding: 4px 10px;
            border-radius: 10px;
            font-size: 11px;
            font-weight: bold;
        }
        .logout-btn {
            background: rgba(255,255,255,0.2);
            border: 1px solid white;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            cursor: pointer;
        }
        .logout-btn:hover {
            background: rgba(255,255,255,0.3);
        }
    `]
})
export class NavbarComponent {
    constructor(
        public authService: AuthService,
        private router: Router
    ) { }

    getUsername(): string {
        return localStorage.getItem('username') || 'User';
    }

    isAdmin(): boolean {
        return this.authService.isAdmin();
    }

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}

