import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FoodService } from '../../services/food.service';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-analyze',
    templateUrl: './analyze.component.html'
})
export class AnalyzeComponent {
    selectedFile: File | null = null;
    result: any = null;
    loading = false;
    fitnessGoal = 'MAINTENANCE';

    fitnessGoals = [
        { value: 'MUSCLE_GAIN', label: '💪 Muscle Gain' },
        { value: 'FAT_LOSS', label: '🔥 Fat Loss' },
        { value: 'WEIGHT_GAIN', label: '📈 Weight Gain' },
        { value: 'MAINTENANCE', label: '⚖️ Maintenance' }
    ];

    constructor(
        private foodService: FoodService,
        private authService: AuthService,
        private router: Router
    ) { }

    onFileSelected(event: any) {
        this.selectedFile = event.target.files[0];
        this.result = null;
    }

    analyzeFood() {
        if (!this.selectedFile) return;

        this.loading = true;
        const reader = new FileReader();

        reader.onload = () => {
            const base64 = (reader.result as string).split(',')[1];
            const userId = Number(localStorage.getItem('userId'));

            this.foodService.analyzeFood(userId, base64, this.fitnessGoal).subscribe({
                next: (response) => {
                    this.result = response;
                    this.loading = false;
                },
                error: (err) => {
                    console.error('Analysis failed', err);
                    this.loading = false;
                }
            });
        };

        reader.readAsDataURL(this.selectedFile);
    }

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}


