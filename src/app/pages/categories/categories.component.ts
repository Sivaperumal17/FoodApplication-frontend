import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="categories-page fade-in">
      <div class="container">
        <div class="page-header">
          <h1>All Food Items</h1>
          <p>Explore our wide variety of food</p>
        </div>

        <!-- Veg Section -->
        <div *ngIf="vegItems.length > 0" class="food-section">
          <h2>Veg</h2>
          <div class="categories-grid">
            <div *ngFor="let item of vegItems" class="category-card card" (click)="goToFood(item.id)">
              <div class="category-header">
                <img [src]="getImageUrl(item.imagePath)" alt="{{item.name}}" class="food-img"/>
                <h3>{{ item.name }}</h3>
              </div>
              <p class="category-description">{{ item.description }}</p>
              <p class="price">Price: ₹{{ item.price }}</p>
            </div>
          </div>
        </div>

        <!-- Non-Veg Section -->
        <div *ngIf="nonVegItems.length > 0" class="food-section">
          <h2>Non-Veg</h2>
          <div class="categories-grid">
            <div *ngFor="let item of nonVegItems" class="category-card card" (click)="goToFood(item.id)">
              <div class="category-header">
                <img [src]="getImageUrl(item.imagePath)" alt="{{item.name}}" class="food-img"/>
                <h3>{{ item.name }}</h3>
              </div>
              <p class="category-description">{{ item.description }}</p>
              <p class="price">Price: ₹{{ item.price }}</p>
            </div>
          </div>
        </div>

        <!-- Cake Section -->
        <div *ngIf="cakeItems.length > 0" class="food-section">
  <h2>Cakes</h2>
  <div class="categories-grid">
    <div *ngFor="let item of cakeItems" class="category-card card" (click)="goToFood(item.id)">
      <img [src]="getImageUrl(item.imagePath)" alt="{{item.name}}" class="food-img"/>
      <h3>{{ item.name }}</h3>
      <p class="category-description">{{ item.description }}</p>
      <p class="price">Price: ₹{{ item.price }}</p>
    </div>
  </div>
</div>

<!-- Juice Section -->
<div *ngIf="juiceItems.length > 0" class="food-section">
  <h2>Juices</h2>
  <div class="categories-grid">
    <div *ngFor="let item of juiceItems" class="category-card card" (click)="goToFood(item.id)">
      <img [src]="getImageUrl(item.imagePath)" alt="{{item.name}}" class="food-img"/>
      <h3>{{ item.name }}</h3>
      <p class="category-description">{{ item.description }}</p>
      <p class="price">Price: ₹{{ item.price }}</p>
    </div>
  </div>
</div>

        <!-- Empty State -->
        <div *ngIf="vegItems.length === 0 && nonVegItems.length === 0" class="no-categories">
          <div class="empty-state">
            <div class="empty-icon">🍽️</div>
            <h3>No Food Items Available</h3>
            <p>Items will appear here when they become available.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .categories-page { padding: 40px 0; }
    .page-header { text-align: center; margin-bottom: 40px; }
    .page-header h1 { font-size: 36px; margin-bottom: 10px; }
    .categories-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
    .category-card { padding: 20px; border: 1px solid #eee; border-radius: 12px; cursor: pointer; transition: transform 0.2s; }
    .category-card:hover { transform: translateY(-5px); box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
    .category-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    .food-img { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; }
    .category-description { font-size: 14px; color: #555; margin-bottom: 8px; }
    .price { font-weight: 600; color: #ff6b35; }
    .food-section h2 { margin-bottom: 20px; font-size: 28px; color: #333; }
    .no-categories { text-align: center; padding: 60px; color: #999; }
    .empty-icon { font-size: 60px; margin-bottom: 20px; opacity: 0.5; }
  `]
})
export class CategoriesComponent implements OnInit {
  vegItems: any[] = [];
  nonVegItems: any[] = [];
  cakeItems: any[] = [];
juiceItems: any[] = [];

  private baseImageUrl = 'https://test.autmdu.in/'; // Adjust to your backend

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit(): void {
    this.loadFoodItems();
  }

  loadFoodItems(): void {
    this.dataService.getActiveFood().subscribe((items: any[]) => {
      console.log('API Response:', items); // Debug API response
      this.vegItems = items.filter(item => item.type?.toLowerCase() === 'veg');
      this.nonVegItems = items.filter(item => item.type?.toLowerCase() === 'non-veg');
      this.cakeItems = items.filter(item => item.type?.toLowerCase() === 'cake');
    this.juiceItems = items.filter(item => item.type?.toLowerCase() === 'juice');
    });
  }

 getImageUrl(path: string): string {
    // Extract filename and use public URL
    return 'https://test.autmdu.in/uploads/' + path.split('/').pop();
  }

  goToFood(id: number): void {
    this.router.navigate(['/product', id]); // Navigate to product detail
  }
}
