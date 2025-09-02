// Order models based on the restaurant DB structure
export interface Order {
  id: number;
  user_id: number;
  total_amount: number;
  status: string;
  payment_method: string;
  payment_status: string;
  order_type: string;
  created_at: string;
  orderItems: OrderItem[];
}

export interface OrderItem {
  menu_item_id: number;
  quantity: number;
  price: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

import { MenuItem } from './menu-item.model';