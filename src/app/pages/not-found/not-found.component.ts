// 404 Not Found page component
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="not-found-page fade-in">
      <div class="container">
        <div class="not-found-content">
          <div class="error-illustration">
            <div class="error-number">404</div>
            <div class="error-icon">🍽️</div>
          </div>
          
          <div class="error-text">
            <h1>Oops! Page Not Found</h1>
            <p>
              The page you're looking for seems to have been moved, deleted, or doesn't exist. 
              Don't worry, let's get you back to something delicious!
            </p>
          </div>

          <div class="error-actions">
            <a routerLink="/home" class="btn">Back to Home</a>
            <a routerLink="/categories" class="btn btn-outline">Browse Menu</a>
          </div>

          <div class="helpful-links">
            <h3>Quick Links</h3>
            <div class="links-grid">
              <a routerLink="/categories" class="quick-link">
                <span class="link-icon">🍽️</span>
                <span>Browse Categories</span>
              </a>
              <a routerLink="/about" class="quick-link">
                <span class="link-icon">ℹ️</span>
                <span>About Us</span>
              </a>
              <a routerLink="/contact" class="quick-link">
                <span class="link-icon">📞</span>
                <span>Contact Support</span>
              </a>
              <a routerLink="/feedback" class="quick-link">
                <span class="link-icon">💬</span>
                <span>Give Feedback</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-page {
      padding: 60px 0;
      min-height: calc(100vh - 140px);
      display: flex;
      align-items: center;
    }

    .not-found-content {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }

    .error-illustration {
      position: relative;
      margin-bottom: 40px;
    }

    .error-number {
      font-size: 120px;
      font-weight: 900;
      color: #ff6b35;
      line-height: 1;
      opacity: 0.8;
    }

    .error-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 48px;
      background: white;
      padding: 16px;
      border-radius: 50%;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .error-text {
      margin-bottom: 40px;
    }

    .error-text h1 {
      font-size: 36px;
      font-weight: 700;
      color: #333;
      margin-bottom: 16px;
    }

    .error-text p {
      font-size: 18px;
      color: #666;
      line-height: 1.6;
      max-width: 500px;
      margin: 0 auto;
    }

    .error-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      margin-bottom: 50px;
      flex-wrap: wrap;
    }

    .helpful-links {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    }

    .helpful-links h3 {
      font-size: 20px;
      font-weight: 600;
      color: #333;
      margin-bottom: 20px;
    }

    .links-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .quick-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      text-decoration: none;
      color: #333;
      transition: all 0.3s ease;
    }

    .quick-link:hover {
      background: #ff6b35;
      color: white;
      transform: translateY(-2px);
    }

    .link-icon {
      font-size: 20px;
    }

    .quick-link span:last-child {
      font-weight: 500;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .not-found-page {
        padding: 40px 0;
      }

      .error-number {
        font-size: 80px;
      }

      .error-icon {
        font-size: 32px;
        padding: 12px;
      }

      .error-text h1 {
        font-size: 28px;
      }

      .error-text p {
        font-size: 16px;
      }

      .error-actions {
        flex-direction: column;
        align-items: center;
      }

      .error-actions .btn {
        width: 100%;
        max-width: 280px;
      }

      .links-grid {
        grid-template-columns: 1fr;
      }

      .helpful-links {
        padding: 20px;
      }
    }
  `]
})
export class NotFoundComponent {}