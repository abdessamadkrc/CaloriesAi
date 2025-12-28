import { Component, OnInit } from '@angular/core';
import { FoodService } from '../../services/food.service';

@Component({
    selector: 'app-history',
    template: `
        <div class="history-container">
            <h2>📊 Your Food Analysis History</h2>
            
            <div class="stats-bar" *ngIf="history.length > 0">
                <div class="stat">
                    <span class="stat-value">{{ history.length }}</span>
                    <span class="stat-label">Total Analyses</span>
                </div>
                <div class="stat">
                    <span class="stat-value">{{ getTotalCalories() }}</span>
                    <span class="stat-label">Total Calories</span>
                </div>
                <div class="stat">
                    <span class="stat-value">{{ getAverageCalories() }}</span>
                    <span class="stat-label">Avg per Meal</span>
                </div>
            </div>

            <div class="loading" *ngIf="loading">Loading your history...</div>
            
            <div class="empty-state" *ngIf="!loading && history.length === 0">
                <p>No food analyses yet!</p>
                <a routerLink="/analyze" class="analyze-link">Analyze your first food 📸</a>
            </div>

            <div class="history-list" *ngIf="history.length > 0">
                <div class="history-item" *ngFor="let item of history">
                    <div class="food-info">
                        <h3>{{ item.foodName }}</h3>
                        <span class="date">{{ item.analyzedAt | date:'short' }}</span>
                    </div>
                    <div class="nutrition-summary">
                        <span class="calories">🔥 {{ item.calories }} cal</span>
                        <span class="macro">💪 {{ item.protein }}g protein</span>
                        <span class="macro">🍞 {{ item.carbs }}g carbs</span>
                        <span class="macro">🧈 {{ item.fat }}g fat</span>
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [`
        .history-container {
            max-width: 800px;
            margin: 30px auto;
            padding: 20px;
        }
        h2 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
        }
        .stats-bar {
            display: flex;
            justify-content: space-around;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 30px;
            color: white;
        }
        .stat {
            text-align: center;
        }
        .stat-value {
            display: block;
            font-size: 28px;
            font-weight: bold;
        }
        .stat-label {
            font-size: 12px;
            opacity: 0.9;
        }
        .loading, .empty-state {
            text-align: center;
            padding: 50px;
            color: #666;
        }
        .analyze-link {
            display: inline-block;
            margin-top: 15px;
            padding: 12px 25px;
            background: #667eea;
            color: white;
            text-decoration: none;
            border-radius: 25px;
        }
        .history-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        .history-item {
            background: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.08);
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
        }
        .food-info h3 {
            color: #333;
            margin: 0 0 5px 0;
        }
        .date {
            color: #999;
            font-size: 12px;
        }
        .nutrition-summary {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
        }
        .calories {
            font-weight: bold;
            color: #e74c3c;
        }
        .macro {
            color: #666;
            font-size: 14px;
        }
    `]
})
export class HistoryComponent implements OnInit {
    history: any[] = [];
    loading = true;

    constructor(private foodService: FoodService) { }

    ngOnInit() {
        const userId = Number(localStorage.getItem('userId'));
        this.foodService.getHistory(userId).subscribe({
            next: (data) => {
                this.history = data;
                this.loading = false;
            },
            error: () => {
                this.loading = false;
            }
        });
    }

    getTotalCalories(): number {
        return this.history.reduce((sum, item) => sum + (item.calories || 0), 0);
    }

    getAverageCalories(): number {
        if (this.history.length === 0) return 0;
        return Math.round(this.getTotalCalories() / this.history.length);
    }
}
