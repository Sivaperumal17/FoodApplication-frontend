// Coupon model based on the restaurant DB structure
export interface Coupon {
  id: number;
  code: string;
  discount_type: string;
  discount_value: number;
  expiry_date: string;
  active: boolean;
  created_at: string;
}