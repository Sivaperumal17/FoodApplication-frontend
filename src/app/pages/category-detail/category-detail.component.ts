// Category detail page showing menu items for a specific category
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Category } from '../../models/category.model';
import { MenuItem } from '../../models/menu-item.model';
import { Router} from '@angular/router';

@Component({
  selector: 'app-category-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="category-detail-page fade-in">
      <div class="container">
        <div class="page-header" *ngIf="category">
          <div class="breadcrumb">
            <a routerLink="/categories">Categories</a>
            <span class="separator">›</span>
            <span>{{ category.name }}</span>
          </div>
          <h1>{{ category.name }}</h1>
          <p>{{ category.description }}</p>
        </div>

        <div class="menu-items-grid" *ngIf="menuItems.length > 0">
          <div 
            *ngFor="let item of menuItems" 
            class="menu-item-card card"
          >
            <div class="item-image">
           <img [src]="getImageUrl(item.imagePath)" alt="{{item.name}}" class="food-img"/>
              <div class="availability-badge" [class.unavailable]="!item.active">
                {{ item.active ? 'Available' : 'Unavailable' }}
              </div>
            </div>
            <div class="item-content">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-description">{{ item.description }}</p>
              <div class="item-actions">
                <span class="item-price">₹{{ item.price }}</span>
                <div class="action-buttons">
                  <a [routerLink]="['/product', item.id]" class="btn btn-outline">Details</a>
                 <button 
  class="btn"
  (click)="buyNow(item)"
  [disabled]="!item.active"
>
  Buy Now
</button>

                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="menuItems.length === 0 && !loading" class="no-items">
          <div class="empty-state">
            <div class="empty-icon">🍽️</div>
            <h3>No Items Available</h3>
            <p>Items for this category will appear here when they become available.</p>
            <a routerLink="/categories" class="btn">Browse Other Categories</a>
          </div>
        </div>

        <div *ngIf="loading" class="loading-state">
          <div class="loading"></div>
          <p>Loading menu items...</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .category-detail-page {
      padding: 40px 0;
    }

    .page-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .breadcrumb {
      font-size: 14px;
      margin-bottom: 20px;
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

    .page-header h1 {
      font-size: 42px;
      font-weight: 700;
      color: #333;
      margin-bottom: 16px;
    }

    .page-header p {
      font-size: 18px;
      color: #666;
      max-width: 600px;
      margin: 0 auto;
    }

    .menu-items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  padding: 0;
}

.menu-item-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.menu-item-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

.item-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.food-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease, filter 0.3s ease;
  border-bottom: 1px solid #eee;
}

/* Dim image if unavailable */
.menu-item-card .unavailable ~ .food-img,
.menu-item-card.unavailable img {
  filter: grayscale(80%) brightness(70%);
  cursor: not-allowed;
}

.menu-item-card:hover .food-img {
  transform: scale(1.05);
}

.availability-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #28a745;
  color: #fff;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 20px;
  text-transform: uppercase;
}

.availability-badge.unavailable {
  background-color: #dc3545;
}

.item-content {
  padding: 16px 20px;
}

.item-name {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.item-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  line-height: 1.4;
}

.item-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.item-price {
  font-size: 18px;
  font-weight: 700;
  color: #ff6b35;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-buttons .btn {
  padding: 6px 14px;
  font-size: 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-buttons .btn:hover:not(:disabled) {
  opacity: 0.85;
}

.action-buttons .btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 768px) {
  .menu-items-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

    .no-items,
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
      .category-detail-page {
        padding: 20px 0;
      }

      .page-header h1 {
        font-size: 32px;
      }

      .menu-items-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .item-actions {
        flex-direction: column;
        align-items: stretch;
      }

      .action-buttons {
        width: 100%;
      }

      .action-buttons .btn {
        flex: 1;
      }
    }
  `]
})
export class CategoryDetailComponent implements OnInit {
  category: Category | undefined;
  menuItems: MenuItem[] = [];
  loading = true;
  http: any;
  orderService: any;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
     private router: Router 
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const categoryId = +params['id'];
      this.loadCategory(categoryId);
      this.loadMenuItems(categoryId);
    });
  }

  loadCategory(id: number): void {
    this.dataService.getCategoryById(id).subscribe(category => {
      this.category = category;
    });
  }

  getImageUrl(path: string): string {
    // Extract filename and use public URL
    return 'https://test.autmdu.in/uploads/' + path.split('/').pop();
  }

  loadMenuItems(categoryId: number): void {
    this.loading = true;
    this.dataService.getMenuItemsByCategory(categoryId).subscribe(items => {
      this.menuItems = items;
      this.loading = false;
    });
  }

buyNow(item: MenuItem): void {
  this.orderService.placeOrder(item).subscribe({
    next: (res: any) => {          // Explicitly typed as any (or use proper type)
      console.log('Order placed:', res);
      this.router.navigate(['/order-confirmation']);
    },
    error: (err: any) => {         // Explicitly typed as any (or use proper type)
      console.error('Order error:', err);
      alert('Order failed, try again.');
    }
  });
}



}