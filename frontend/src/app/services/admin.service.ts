import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

const API_URL = 'http://localhost:8080/api';

@Injectable({
    providedIn: 'root'
})
export class AdminService {

    constructor(
        private http: HttpClient,
        private authService: AuthService
    ) { }

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            'Authorization': `Bearer ${this.authService.getToken()}`
        });
    }

    getAllUsers(): Observable<any[]> {
        return this.http.get<any[]>(`${API_URL}/admin/users`,
            { headers: this.getHeaders() }
        );
    }

    updateUserRole(userId: number, role: string): Observable<any> {
        return this.http.put(`${API_URL}/admin/users/${userId}/role`,
            { role },
            { headers: this.getHeaders() }
        );
    }

    deleteUser(userId: number): Observable<any> {
        return this.http.delete(`${API_URL}/admin/users/${userId}`,
            { headers: this.getHeaders() }
        );
    }
}
