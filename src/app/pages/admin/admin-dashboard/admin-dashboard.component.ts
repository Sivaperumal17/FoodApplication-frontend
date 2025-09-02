import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  shopName: string = '';
  orders: any[] = []; // To store fetched orders

  constructor(private http: HttpClient) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && localStorage.getItem('user')) {
      const parsedUser = JSON.parse(localStorage.getItem('user')!);
      this.shopName = parsedUser.store_name || 'Restaurant Admin';
    }
    this.loadOrders();
  }

  loadOrders() {
    this.http.get<any[]>('https://test.autmdu.in/api/orders/all')
      .subscribe({
        next: (data) => this.orders = data,
        error: (err) => console.error('Error loading orders:', err)
      });
  }

updateStatus(order: any) {
  const newStatus = prompt("Enter new status (PENDING, APPROVED, REJECTED):", order.status);
  if (newStatus && ['PENDING','APPROVED','REJECTED'].includes(newStatus.toUpperCase())) {
    this.http.put('https://test.autmdu.in/api/orders/update-status', {
      order_id: order.order_id,
      status: newStatus
    }).subscribe({
      next: () => {
        order.status = newStatus.toUpperCase();
        alert('Status updated successfully!');
      },
      error: err => console.error('Error updating status:', err)
    });
  } else {
    alert('Invalid status!');
  }
}

}
