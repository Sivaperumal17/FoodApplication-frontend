// Menu Item model based on the restaurant DB structure
export interface MenuItem {
    admin_id: any;
imagePath: string;
  id: number;
  category_id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  availability: boolean;
  created_at: string;
  type?: 'Veg' | 'Non-veg'; 
    active?: boolean; 
}