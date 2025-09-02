import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>FoodHub</h3>
            <p>Delicious food delivered to your doorstep</p>
          </div>
          <div class="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a routerLink="/home">Home</a></li>
              <li><a routerLink="/categories">Categories</a></li>
              <li><a routerLink="/about">About</a></li>
              <li><a routerLink="/contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Contact Info</h4>
            <p>📞 +91 98765 43210</p>
         <p>info&#64;foodhub.com</p>


          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 FoodHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 140px);
      padding-top: 80px;
    }

    .footer {
      background-color: #2c3e50;
      color: white;
      padding: 40px 0 20px;
      margin-top: 60px;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
      margin-bottom: 30px;
    }

    .footer-section h3,
    .footer-section h4 {
      margin-bottom: 15px;
      color: #ff6b35;
    }

    .footer-section ul {
      list-style: none;
    }

    .footer-section ul li {
      margin-bottom: 8px;
    }

    .footer-section ul li a {
      color: #bdc3c7;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .footer-section ul li a:hover {
      color: #ff6b35;
    }

    .footer-bottom {
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid #34495e;
      color: #bdc3c7;
    }

    @media (max-width: 768px) {
      main {
        padding-top: 70px;
      }
      
      .footer-content {
        grid-template-columns: 1fr;
        text-align: center;
      }
    }
  `]
})
export class AppComponent {
  title = 'food-delivery';
}