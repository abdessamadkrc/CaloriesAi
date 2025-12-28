import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-home',
    template: `
        <div class="home-container">
            <div class="hero">
                <h1>🍽️ Welcome to Food Calorie Analyzer</h1>
                <p>Upload a photo of your food and get instant AI-powered nutritional analysis</p>
            </div>

            <div class="features">
                <div class="feature-card">
                    <div class="feature-icon">📸</div>
                    <h3>Snap & Analyze</h3>
                    <p>Take a photo of any food and our AI will identify it instantly</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📊</div>
                    <h3>Nutritional Data</h3>
                    <p>Get calories, protein, carbs, and fat estimates</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🎯</div>
                    <h3>Fitness Advice</h3>
                    <p>Personalized recommendations based on your fitness goals</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📈</div>
                    <h3>Track History</h3>
                    <p>View your food analysis history and track your diet</p>
                </div>
            </div>

            <div class="cta-section">
                <a routerLink="/analyze" class="cta-button">Start Analyzing 🚀</a>
            </div>
        </div>
    `,
    styles: [`
        .home-container {
            max-width: 900px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        .hero {
            text-align: center;
            margin-bottom: 50px;
        }
        .hero h1 {
            font-size: 32px;
            color: #333;
            margin-bottom: 15px;
        }
        .hero p {
            font-size: 18px;
            color: #666;
        }
        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 25px;
            margin-bottom: 50px;
        }
        .feature-card {
            background: white;
            padding: 30px 20px;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 3px 15px rgba(0,0,0,0.1);
            transition: transform 0.3s;
        }
        .feature-card:hover {
            transform: translateY(-5px);
        }
        .feature-icon {
            font-size: 40px;
            margin-bottom: 15px;
        }
        .feature-card h3 {
            color: #333;
            margin-bottom: 10px;
        }
        .feature-card p {
            color: #666;
            font-size: 14px;
        }
        .cta-section {
            text-align: center;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 40px;
            border-radius: 30px;
            text-decoration: none;
            font-size: 18px;
            font-weight: bold;
            transition: transform 0.3s, box-shadow 0.3s;
        }
        .cta-button:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }
    `]
})
export class HomeComponent {
    constructor(private authService: AuthService) { }
}
