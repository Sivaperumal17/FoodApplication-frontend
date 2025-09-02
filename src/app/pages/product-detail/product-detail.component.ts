// Product detail page showing detailed information about a menu item
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { MenuItem } from '../../models/menu-item.model';
import { Category } from '../../models/category.model';
import { OrderService } from '../../services/order.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="product-detail-page fade-in">
      <div class="container">
        <div class="breadcrumb" *ngIf="menuItem">
          <a routerLink="/categories">Categories</a>
          <span class="separator">›</span>
          <a [routerLink]="['/category', menuItem.category_id]" *ngIf="category">{{ category.name }}</a>
          <span class="separator" *ngIf="category">›</span>
          <span>{{ menuItem.name }}</span>
        </div>

        <div class="product-content" *ngIf="menuItem">
          <div class="product-image">
           <img [src]="getImageUrl(menuItem.imagePath)" alt="{{menuItem.name}}" class="food-img"/>
            <div class="availability-badge" [class.unavailable]="!menuItem.active">
  {{ menuItem.active ? 'Available' : 'Unavailable' }}
</div>
          </div>

          <div class="product-info">
            <h1 class="product-title">{{ menuItem.name }}</h1>
            <p class="product-description">{{ menuItem.description }}</p>
            
            <div class="price-section">
              <span class="price">₹{{ menuItem.price }}</span>
              <span class="price-label">per item</span>
            </div>

            <div class="quantity-section" *ngIf="menuItem.active">
              <label class="quantity-label">Quantity:</label>
              <div class="quantity-controls">
                <button 
                  class="quantity-btn"
                  (click)="decreaseQuantity()"
                  [disabled]="quantity <= 1"
                >-</button>
                <input 
                  type="number" 
                  [(ngModel)]="quantity" 
                  min="1" 
                  max="10"
                  class="quantity-input"
                  (change)="validateQuantity()"
                />
                <button 
                  class="quantity-btn"
                  (click)="increaseQuantity()"
                  [disabled]="quantity >= 10"
                >+</button>
              </div>
            </div>

            <div class="total-section" *ngIf="menuItem.active">
              <span class="total-label">Total: </span>
              <span class="total-price">₹{{ getTotalPrice() }}</span>
            </div>

            <div class="action-buttons">
            <button 
            class="btn"
            (click)="buyNow()"
            [disabled]="!menuItem.active"
            *ngIf="menuItem.active"
          >
            Buy Now ({{ quantity }})
          </button> 
          <div class="unavailable-message" *ngIf="!menuItem.active">
            <span class="unavailable-text">This item is currently unavailable</span>
          </div>
          <a [routerLink]="['/categories']" class="btn btn-outline">
            Back to Category
          </a>
        </div>
            <div class="product-meta">
              <div class="meta-item">
            <strong>Category:</strong> 
            <span>{{ menuItem.name }} 
                  <small *ngIf="menuItem?.type">({{ menuItem.type }})</small>
            </span>
          </div>
            </div>
          </div>
        </div>

        <div *ngIf="!menuItem && !loading" class="not-found">
          <div class="empty-state">
            <div class="empty-icon">❌</div>
            <h3>Product Not Found</h3>
            <p>The product you're looking for doesn't exist or has been removed.</p>
            <a routerLink="/categories" class="btn">Browse Categories</a>
          </div>
        </div>

        <div *ngIf="loading" class="loading-state">
          <div class="loading"></div>
          <p>Loading product details...</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-detail-page {
      padding: 40px 0;
    }
.food-img {
  width: 100%;             
  max-width: 800px;       
  height: 600px;           
  border-radius: 20px;     
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1); 
  object-fit: cover;      
  transition: transform 0.3s ease; 
  display: block;
  margin: 0 auto;          
}

.food-img:hover {
  transform: scale(1.05);  /* subtle zoom on hover */
}

    .breadcrumb {
      font-size: 14px;
      margin-bottom: 30px;
      color: #666;
    }

    .breadcrumb a {
      color: #ff6b35;
      text-decoration: none;
    }

    .breadcrumb a:hover {
      text-decoration: underline;
    }

    .separator {
      margin: 0 8px;
      color: #ccc;
    }

    .product-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }

    .product-image {
      position: relative;
    }

    .product-image img {
      width: 100%;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }

    .availability-badge {
      position: absolute;
      top: 16px;
      right: 16px;
      background: #28a745;
      color: white;
      padding: 8px 16px;
      border-radius: 25px;
      font-size: 14px;
      font-weight: 600;
    }

    .availability-badge.unavailable {
      background: #dc3545;
    }

    .product-info {
      padding: 20px 0;
    }

    .product-title {
      font-size: 36px;
      font-weight: 700;
      color: #333;
      margin-bottom: 20px;
    }

    .product-description {
      font-size: 18px;
      color: #666;
      line-height: 1.6;
      margin-bottom: 30px;
    }

    .price-section {
      margin-bottom: 30px;
    }

    .price {
      font-size: 32px;
      font-weight: 700;
      color: #ff6b35;
    }

    .price-label {
      font-size: 16px;
      color: #666;
      margin-left: 8px;
    }

    .quantity-section {
      margin-bottom: 30px;
    }

    .quantity-label {
      display: block;
      font-weight: 600;
      margin-bottom: 12px;
      color: #333;
    }

    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .quantity-btn {
      width: 40px;
      height: 40px;
      border: 2px solid #ff6b35;
      background: white;
      color: #ff6b35;
      border-radius: 8px;
      cursor: pointer;
      font-size: 18px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .quantity-btn:hover:not(:disabled) {
      background: #ff6b35;
      color: white;
    }

    .quantity-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quantity-input {
      width: 80px;
      height: 40px;
      text-align: center;
      border: 2px solid #e1e5e9;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
    }

    .quantity-input:focus {
      outline: none;
      border-color: #ff6b35;
    }

    .total-section {
      margin-bottom: 30px;
      padding: 20px;
      background: #fff2ee;
      border-radius: 12px;
    }

    .total-label {
      font-size: 18px;
      color: #333;
    }

    .total-price {
      font-size: 28px;
      font-weight: 700;
      color: #ff6b35;
    }

    .action-buttons {
      display: flex;
      gap: 16px;
      margin-bottom: 40px;
      flex-wrap: wrap;
    }

    .action-buttons .btn {
      flex: 1;
      min-width: 160px;
    }

    .unavailable-message {
      padding: 16px;
      background: #f8d7da;
      border: 1px solid #f5c6cb;
      border-radius: 8px;
      color: #721c24;
      text-align: center;
      flex: 1;
    }

    .unavailable-text {
      font-weight: 500;
    }

    .product-meta {
      border-top: 1px solid #e9ecef;
      padding-top: 30px;
    }

    .meta-item {
      margin-bottom: 12px;
      color: #666;
    }

    .meta-item strong {
      color: #333;
      margin-right: 8px;
    }

    .not-found,
    .loading-state {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .empty-state {
      text-align: center;
      padding: 40px;
    }

    .empty-icon {
      font-size: 80px;
      margin-bottom: 20px;
      opacity: 0.5;
    }

    .empty-state h3 {
      font-size: 24px;
      color: #666;
      margin-bottom: 16px;
    }

    .empty-state p {
      color: #999;
      margin-bottom: 24px;
    }

    .loading-state {
      flex-direction: column;
      gap: 16px;
      color: #666;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .product-detail-page {
        padding: 20px 0;
      }

      .product-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .product-title {
        font-size: 28px;
      }

      .action-buttons {
        flex-direction: column;
      }

      .action-buttons .btn {
        width: 100%;
        min-width: auto;
      }
    }
  `]
})
export class ProductDetailComponent implements OnInit {

  category: Category | undefined;
  quantity = 1;
  loading = true;
  menuItem: MenuItem & { active?: boolean } | undefined;
  userId: any;
  adminId: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService,
    private orderService: OrderService,
      private http: HttpClient 
  ) { }

 ngOnInit(): void {
  this.route.params.subscribe(params => {
    const productId = +params['id'];
    this.loadProduct(productId);
  });

  // Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  this.userId = user.id;
}

loadProduct(id: number): void {
  this.loading = true;
  this.dataService.getMenuItemById(id).subscribe(item => {
    this.menuItem = item;
    this.loading = false;
    if (item) {
      this.loadCategory(item.category_id);
      // Set adminId from product owner
      this.adminId = item.owner.id;
    }
  });
}


  loadCategory(categoryId: number): void {
    if (!this.menuItem) return;
    this.dataService.getCategoryById(categoryId).subscribe(category => {
      this.category = { ...category, type: this.menuItem!.type };
    });
  }

  getImageUrl(path: string): string {
    return 'https://test.autmdu.in/uploads/' + path.split('/').pop();
  }

  increaseQuantity(): void { if (this.quantity < 10) this.quantity++; }
  decreaseQuantity(): void { if (this.quantity > 1) this.quantity--; }
  validateQuantity(): void { if (this.quantity < 1) this.quantity = 1; else if (this.quantity > 10) this.quantity = 10; }
  getTotalPrice(): number { return this.menuItem ? this.menuItem.price * this.quantity : 0; }

buyNow() {
  if (!this.menuItem) return;

  const orderPayload = {
    admin: { id: this.adminId },
    customer: { id: this.userId },
    food: { id: this.menuItem.id },
    quantity: this.quantity,
    totalPrice: this.getTotalPrice(),
    status: "PENDING"
  };

  

  this.http.post('https://test.autmdu.in/api/orders/buy', orderPayload)
    .subscribe({
      next: (res: any) => {
        
        window.alert('✅ Order placed successfully!');
        
         this.router.navigate(['/categories']);
      },
      error: (err: any) => {
        console.error('Order error:', err);
        window.alert('❌ Failed to place order. Please try again.');
      }
    });
}

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  }
}