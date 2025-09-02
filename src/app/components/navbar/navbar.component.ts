// src/app/components/navbar/navbar.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
 <nav class="navbar">
  <div class="container">
    <div class="nav-content">
      <!-- Brand -->
      <div class="nav-brand">
        <a routerLink="/home" class="brand-link">
          <span class="brand-icon">🍽️</span>
          <span class="brand-text">FoodHub</span>
        </a>
      </div>

      <!-- Mobile Menu Toggle -->
      <button class="mobile-menu-toggle" (click)="toggleMobileMenu()">
        <span class="hamburger"></span>
      </button>

      <!-- User Navbar for ADMIN -->
      <div class="nav-links" *ngIf="currentUser?.role === 'ADMIN'">
        <a routerLink="/admin/add-menu" routerLinkActive="active" (click)="closeMobileMenu()">Manage Food</a>
        <a routerLink="/admin-dashboard" routerLinkActive="active" (click)="closeMobileMenu()">Manage Orders</a>
         <div class="user-dropdown" [class.open]="dropdownOpen">
            <button class="user-button" (click)="toggleDropdown()">
              <span class="user-icon">👤</span>
              <span class="user-name">{{ currentUser?.username }}</span>
              <span class="dropdown-arrow">▼</span>
            </button>
            <div class="dropdown-menu" *ngIf="dropdownOpen">
              <button class="logout-btn" (click)="logout()">Logout</button>
            </div>
          </div>
      </div>

      <!-- User Navbar for USER -->
      <div class="nav-links" *ngIf="currentUser?.role === 'USER'" [class.active]="mobileMenuOpen">
        <a routerLink="/home" routerLinkActive="active" (click)="closeMobileMenu()">Home</a>
        <a routerLink="/categories" routerLinkActive="active" (click)="closeMobileMenu()">Categories</a>
        <a routerLink="/about" routerLinkActive="active" (click)="closeMobileMenu()">About</a>
        <a routerLink="/contact" routerLinkActive="active" (click)="closeMobileMenu()">Contact</a>
        <a routerLink="/feedback" routerLinkActive="active" (click)="closeMobileMenu()">Feedback</a>

        <!-- Dropdown -->
        <div class="user-menu">
          <div class="user-dropdown" [class.open]="dropdownOpen">
            <button class="user-button" (click)="toggleDropdown()">
              <span class="user-icon">👤</span>
              <span class="user-name">{{ currentUser?.username }}</span>
              <span class="dropdown-arrow">▼</span>
            </button>
            <div class="dropdown-menu" *ngIf="dropdownOpen">
              <button class="logout-btn" (click)="logout()">Logout</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Auth Links if not logged in -->
      <div class="auth-section" *ngIf="!currentUser">
        <a routerLink="/login" class="btn btn-outline" (click)="closeMobileMenu()">Login</a>
        <a routerLink="/register" class="btn" (click)="closeMobileMenu()">Register</a>
      </div>
    </div>
  </div>
</nav>

  `,
styles: [`
    .navbar {
      background: white;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      height: 70px;
    }

    .nav-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
    }

    .nav-brand .brand-link {
      display: flex;
      align-items: center;
      text-decoration: none;
      color: #333;
      font-weight: 700;
      font-size: 24px;
    }

    .brand-icon {
      font-size: 28px;
      margin-right: 8px;
    }

    .brand-text {
      color: #ff6b35;
    }

    .mobile-menu-toggle {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
    }

    .hamburger {
      display: block;
      width: 25px;
      height: 3px;
      background: #333;
      position: relative;
      transition: all 0.3s ease;
    }

    .hamburger::before,
    .hamburger::after {
      content: '';
      position: absolute;
      width: 25px;
      height: 3px;
      background: #333;
      transition: all 0.3s ease;
    }

    .hamburger::before {
      top: -8px;
    }

    .hamburger::after {
      bottom: -8px;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .nav-links a {
      text-decoration: none;
      color: #555;
      font-weight: 500;
      transition: color 0.3s ease;
      position: relative;
    }

    .nav-links a:hover,
    .nav-links a.active {
      color: #ff6b35;
    }

    .nav-links a.active::after {
      content: '';
      position: absolute;
      bottom: -20px;
      left: 0;
      right: 0;
      height: 3px;
      background: #ff6b35;
      border-radius: 2px;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .cart-link {
      position: relative;
      padding: 8px;
      border-radius: 8px;
      transition: background-color 0.3s ease;
      text-decoration: none;
    }

    .cart-link:hover {
      background-color: #f8f9fa;
    }

    .cart-icon {
      font-size: 24px;
    }

    .cart-count {
      position: absolute;
      top: -2px;
      right: -2px;
      background: #ff6b35;
      color: white;
      border-radius: 50%;
      min-width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
    }

    .auth-section {
      display: flex;
      gap: 12px;
    }

    .user-menu {
      position: relative;
    }

    .user-dropdown {
      position: relative;
    }

    .user-button {
      display: flex;
      align-items: center;
      gap: 8px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 8px;
      transition: background-color 0.3s ease;
    }

    .user-button:hover {
      background-color: #f8f9fa;
    }

    .user-icon {
      font-size: 20px;
    }

    .user-name {
      font-weight: 500;
      color: #333;
    }

    .dropdown-arrow {
      font-size: 12px;
      color: #666;
      transition: transform 0.3s ease;
    }

    .user-dropdown.open .dropdown-arrow {
      transform: rotate(180deg);
    }

    .dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      min-width: 180px;
      padding: 8px 0;
      margin-top: 8px;
      z-index: 1001;
    }

    .dropdown-menu a,
    .dropdown-menu button {
      display: block;
      width: 100%;
      padding: 12px 20px;
      text-decoration: none;
      color: #333;
      background: none;
      border: none;
      text-align: left;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .dropdown-menu a:hover,
    .dropdown-menu button:hover {
      background-color: #f8f9fa;
    }

    .logout-btn {
      color: #dc3545;
      border-top: 1px solid #e9ecef;
    }

    .logout-btn:hover {
      background-color: #fff5f5;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .mobile-menu-toggle {
        display: block;
      }

      .nav-links,
      .nav-actions {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        flex-direction: column;
        padding: 20px;
        gap: 16px;
      }

      .nav-links.active,
      .nav-actions.active {
        display: flex;
      }

      .nav-links a.active::after {
        display: none;
      }

      .auth-section {
        flex-direction: column;
        width: 100%;
      }

      .auth-section .btn {
        width: 100%;
        text-align: center;
      }

      .dropdown-menu {
        position: static;
        box-shadow: none;
        background: #f8f9fa;
        margin: 10px 0;
      }
    }
  `]
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  mobileMenuOpen = false;
  dropdownOpen = false;

  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  toggleMobileMenu(): void { this.mobileMenuOpen = !this.mobileMenuOpen; }
  closeMobileMenu(): void { this.mobileMenuOpen = false; this.dropdownOpen = false; }
  toggleDropdown(): void { this.dropdownOpen = !this.dropdownOpen; }
  closeDropdown(): void { this.dropdownOpen = false; this.closeMobileMenu(); }

  logout(): void {
    this.authService.logout();
    this.closeDropdown();
    this.router.navigate(['/home']);
  }
}
