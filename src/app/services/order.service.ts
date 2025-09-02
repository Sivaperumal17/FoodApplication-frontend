import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuItem } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'https://test.autmdu.in/api/orders'; // Spring Boot API

  constructor(private http: HttpClient) { }

  placeOrder(menuItem: MenuItem, quantity: number, userId: number): Observable<any> {
  const order = {
    quantity: quantity,
    status: 'PENDING',                 
    total_price: menuItem.price * quantity,
    admin_id: menuItem.admin_id || 1,  
    user_id: userId,
    food_id: menuItem.id
  };

  console.log('Sending order to backend:', order); // ✅ log the data
  return this.http.post(`${this.apiUrl}/buy`, order);
}

}
