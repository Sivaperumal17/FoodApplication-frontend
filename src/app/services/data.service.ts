import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://test.autmdu.in/api/food/allfood';

  constructor(private http: HttpClient) {}

  // Get all items
  getActiveFood(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Old method: get all categories (alias of active food)
  getCategories(): Observable<any[]> {
    return this.getActiveFood();
  }

  // Old method: get one item by ID
  getCategoryById(id: number): Observable<any> {
    return this.getActiveFood().pipe(
      map(items => items.find(item => item.id === id))
    );
  }

  // Old method: get all menu items
  getMenuItems(): Observable<any[]> {
    return this.getActiveFood();
  }

  // Old method: get one menu item by ID
  getMenuItemById(id: number): Observable<any> {
    return this.getCategoryById(id);
  }

  // Old method: get items by category ID (not available, just return all for now)
  getMenuItemsByCategory(categoryId: number): Observable<any[]> {
    return this.getActiveFood();
  }

  // Old method: saveOrder (no backend yet)
  saveOrder(order: any): Observable<any> {
    return new Observable(observer => {
      console.log('Order saved', order);
      observer.next({ success: true });
      observer.complete();
    });
  }

  // Old method: get user orders (no backend yet)
  getUserOrders(userId: number): Observable<any[]> {
    return new Observable(observer => {
      observer.next([]);
      observer.complete();
    });
  }

  // New methods to separate Veg/Non-Veg
  getVegItems(): Observable<any[]> {
    return this.getActiveFood().pipe(
      map(items => items.filter(item => item.type.toLowerCase() === 'veg'))
    );
  }

  getNonVegItems(): Observable<any[]> {
    return this.getActiveFood().pipe(
      map(items => items.filter(item => item.type.toLowerCase() === 'non-veg'))
    );
  }
}
