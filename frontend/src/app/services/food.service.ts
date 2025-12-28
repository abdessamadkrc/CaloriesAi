import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

const API_URL = 'http://localhost:8080/api';

@Injectable({
    providedIn: 'root'
})
export class FoodService {

    constructor(
        private http: HttpClient,
        private authService: AuthService
    ) { }

    private getHeaders(): HttpHeaders {
        return new HttpHeaders({
            'Authorization': `Bearer ${this.authService.getToken()}`
        });
    }

    analyzeFood(userId: number, imageBase64: string, fitnessGoal: string): Observable<any> {
        return this.http.post(`${API_URL}/food/analyze`,
            { userId, imageBase64, fitnessGoal },
            { headers: this.getHeaders() }
        );
    }

    getHistory(userId: number): Observable<any[]> {
        return this.http.get<any[]>(`${API_URL}/food/history/${userId}`,
            { headers: this.getHeaders() }
        );
    }
}


