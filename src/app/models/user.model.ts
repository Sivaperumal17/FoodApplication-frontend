  // User model based on the restaurant DB structure
  // src/app/models/user.model.ts
  export interface User {
  phone: any;
    id: number;
    name: string;
    username: string;
    email: string;
    password: string;
    phone_number: string;
    address?: string;
    store_name?: string;
    role: 'ADMIN' | 'USER';
    created_at: string;
    
  }

  export interface LoginCredentials {
    email: string;
    password: string;
  }

  export interface RegisterData {
    name: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    address: string;
    store_name?: string;
    role?: 'ADMIN' | 'USER';
  }

