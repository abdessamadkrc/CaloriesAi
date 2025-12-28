import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html'
})
export class LoginComponent {
    username = '';
    password = '';
    email = '';
    isRegister = false;
    error = '';

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    login() {
        this.authService.login(this.username, this.password).subscribe({
            next: (response) => {
                this.authService.saveToken(response.token);
                localStorage.setItem('userId', response.userId);
                localStorage.setItem('username', this.username);
                localStorage.setItem('role', response.role);
                this.router.navigate(['/home']);
            },
            error: (err) => {
                this.error = 'Invalid credentials';
            }
        });
    }

    register() {
        this.authService.register(this.username, this.password, this.email).subscribe({
            next: (response) => {
                this.authService.saveToken(response.token);
                localStorage.setItem('userId', response.userId);
                localStorage.setItem('username', this.username);
                localStorage.setItem('role', response.role);
                this.router.navigate(['/home']);
            },
            error: (err) => {
                this.error = 'Registration failed';
            }
        });
    }

    toggleMode() {
        this.isRegister = !this.isRegister;
        this.error = '';
    }
}

