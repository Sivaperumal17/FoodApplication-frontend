// Home page component with hero section, categories, and featured dishes
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Category } from '../../models/category.model';
import { MenuItem } from '../../models/menu-item.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="home-page fade-in">
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <h1 class="hero-title">
              Delicious Food <br>
              <span class="text-primary">Delivered Fresh</span>
            </h1>
            <p class="hero-subtitle">
              Order your favorite meals from the best restaurants in your area. 
              Fast delivery, great taste, unbeatable prices.
            </p>
            <div class="hero-actions">
              <a routerLink="/categories" class="btn">Order Now</a>
              <a routerLink="/about" class="btn btn-outline">Learn More</a>
            </div>
          </div>
          <div class="hero-image">
            <img src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800" 
                 alt="Delicious food" />
          </div>
        </div>
      </section>

      <!-- Categories Section -->
      <section class="categories-section">
        <div class="container">
          <h2 class="section-title">Browse Categories</h2>
          <div class="categories-grid">
            <div 
              *ngFor="let category of categories" 
              class="category-card card"
              (click)="navigateToCategory(category.id)"
            >
              <div class="category-icon">🍽️</div>
              <h3>{{ category.name }}</h3>
              <p>{{ category.description }}</p>
            </div>
          </div>
        </div>
      </section>

     <!-- Featured Dishes Section -->
    <section class="featured-section">
      <div class="container">
        <h2 class="section-title">Featured Dishes</h2>
        <div #scrollDiv class="featured-scroll">
          <div *ngFor="let item of featuredItems" class="featured-item-card">
           <img [src]="getImageUrl(item.imagePath)" alt="{{item.name}}" class="food-img"/>
            <h4>{{ item.name }}</h4>
          </div>
        </div>
      </div>
    </section>

      <!-- Features Section -->
      <section class="features-section">
        <div class="container">
          <h2 class="section-title">Why Choose FoodHub?</h2>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">🚀</div>
              <h3>Fast Delivery</h3>
              <p>Get your food delivered in 30 minutes or less</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🥘</div>
              <h3>Fresh & Quality</h3>
              <p>Only the freshest ingredients from trusted restaurants</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Competitive prices with regular discounts and offers</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">📱</div>
              <h3>Easy Ordering</h3>
              <p>Simple and intuitive ordering process</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 80px 0;
      color: white;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .hero-title {
      font-size: 48px;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 20px;
    }

    .hero-subtitle {
      font-size: 18px;
      opacity: 0.9;
      margin-bottom: 30px;
      line-height: 1.6;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
    }

    .hero-image img {
      width: 100%;
      border-radius: 16px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }

    .categories-section,
    .featured-section,
    .features-section {
      padding: 60px 0;
    }

    .section-title {
      text-align: center;
      font-size: 36px;
      font-weight: 600;
      margin-bottom: 50px;
      color: #333;
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
    }

    .category-card {
      text-align: center;
      padding: 40px 20px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .category-card:hover {
      transform: translateY(-8px);
    }

    .category-icon {
      font-size: 48px;
      margin-bottom: 20px;
    }

    .category-card h3 {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 10px;
      color: #333;
    }

    .category-card p {
      color: #666;
      font-size: 16px;
    }

     .featured-scroll {
      display: flex;
      overflow-x: auto;
      gap: 20px;
      padding-bottom: 10px;
      scroll-behavior: smooth;
    }

    .featured-item-card {
      flex: 0 0 22%; /* 4 items per row */
      text-align: center;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #eee;
      padding: 10px;
      cursor: pointer;
      transition: transform 0.3s;
    }

    .featured-item-card img {
      width: 100%;
      height: 150px;
      object-fit: cover;
      border-radius: 8px;
    }

    .featured-item-card h4 {
      margin-top: 8px;
      font-size: 16px;
      color: #333;
    }

    .featured-item-card:hover {
      transform: translateY(-5px);
    }

    /* Optional: hide scrollbar on WebKit */
    .featured-scroll::-webkit-scrollbar {
      display: none;
    }

    .menu-item-card {
      overflow: hidden;
    }

    .item-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .item-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .menu-item-card:hover .item-image img {
      transform: scale(1.1);
    }

    .item-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .menu-item-card:hover .item-overlay {
      opacity: 1;
    }

    .item-content {
      padding: 20px;
    }

    .item-name {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 8px;
      color: #333;
    }

    .item-description {
      color: #666;
      margin-bottom: 16px;
      font-size: 14px;
    }

    .item-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .item-price {
      font-size: 20px;
      font-weight: 600;
      color: #ff6b35;
    }

    .view-details {
      color: #ff6b35;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .view-details:hover {
      color: #e55a30;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .feature-card {
      text-align: center;
      padding: 40px 20px;
    }

    .feature-icon {
      font-size: 48px;
      margin-bottom: 20px;
    }

    .feature-card h3 {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 15px;
      color: #333;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .hero {
        padding: 40px 0;
      }

      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-title {
        font-size: 32px;
      }

      .hero-actions {
        justify-content: center;
        flex-wrap: wrap;
      }

      .categories-section,
      .featured-section,
      .features-section {
        padding: 40px 0;
      }

      .section-title {
        font-size: 28px;
        margin-bottom: 30px;
      }

      .featured-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  featuredItems: MenuItem[] = [];
 

  constructor(
    private dataService: DataService,
     private readonly http: HttpClient 
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadFeaturedItems();
  }

  loadCategories(): void {
    this.dataService.getCategories().subscribe(categories => {
      this.categories = categories.slice(0, 4); // Show first 4 categories
    });
  }

   loadFeaturedItems(): void {
    this.http.get<any[]>('https://test.autmdu.in/api/food/allfood')
      .subscribe(data => {
        // Randomize items and pick 12 for display
        this.featuredItems = data
          .filter(d => d.active)
          .sort(() => Math.random() - 0.5)
          .slice(0, 12);
      });
  }

   getImageUrl(path: string): string {
    // Extract filename and use public URL
    return 'https://test.autmdu.in/uploads/' + path.split('/').pop();
  }

  navigateToCategory(categoryId: number): void {
    // This will be handled by the click event and router
  }

}