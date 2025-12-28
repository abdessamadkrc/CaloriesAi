import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8080/api';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(private http: HttpClient) { }

    login(username: string, password: string): Observable<any> {
        return this.http.post(`${API_URL}/auth/login`, { username, password });
    }

    register(username: string, password: string, email: string): Observable<any> {
        return this.http.post(`${API_URL}/auth/register`, { username, password, email });
    }

    saveToken(token: string) {
        localStorage.setItem('token', token);
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    getRole(): string | null {
        return localStorage.getItem('role');
    }

    isAuthenticated(): boolean {
        const token = this.getToken();
        return token !== null && token.length > 0;
    }

    isAdmin(): boolean {
        return this.getRole() === 'ADMIN';
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        localStorage.removeItem('role');
    }
}


