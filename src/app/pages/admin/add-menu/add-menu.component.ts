import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-menu',
  standalone: true,
  imports: [
    RouterModule,
    HttpClientModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './add-menu.component.html',
  styleUrls: ['./add-menu.component.css']
})
export class AddMenuComponent implements OnInit {

  baseUrl = 'https://test.autmdu.in/api/food';
  foods: any[] = [];
  food: any = { id: '', name: '', type: '', description: '', price: '', weight: 0, active: true };
  isEditing = false;
  message: string = '';
  messageType: 'success' | 'error' = 'success';
  selectedFile: File | null = null;
  owner: any = null;

  constructor(private readonly http: HttpClient) {}

  ngOnInit() {
  // Load logged-in user from localStorage
  const storedUser = localStorage.getItem('currentUser'); // <-- use correct key
  if (storedUser) {
    this.owner = JSON.parse(storedUser);
    
  }

  this.loadAllFood();
}


  // -------------------- LOAD FOOD --------------------
  loadAllFood() {
    this.http.get<any[]>(`${this.baseUrl}/allfood`).subscribe({
      next: (res) => {
        // Filter by owner id
        if (this.owner?.id) {
          this.foods = res.filter(f => f.owner?.id === this.owner.id || f.user?.id === this.owner.id);
        } else {
          this.foods = [];
        }
      },
      error: (err) => console.error('Error loading foods:', err)
    });
  }

  loadActiveFood() {
    this.http.get<any[]>(`${this.baseUrl}/activefood`).subscribe({
      next: (res) => {
        if (this.owner?.id) {
          this.foods = res.filter(f => f.owner?.id === this.owner.id || f.user?.id === this.owner.id);
        } else {
          this.foods = [];
        }
        console.log('Filtered active foods:', this.foods);
      },
      error: (err) => console.error('Error loading active foods:', err)
    });
  }

  // -------------------- FILE HANDLING --------------------
  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
      console.log('Selected file:', this.selectedFile);
    }
  }

  getImageUrl(path: string): string {
    if (!path) return '';
    return `https://test.autmdu.in/uploads/${path.split('/').pop()}`;
  }

  openImage(path: string) {
    const url = this.getImageUrl(path);
    if (url) window.open(url, '_blank');
  }

  // -------------------- ADD FOOD --------------------
  addFood() {
    if (!this.selectedFile) {
      this.showMessage('Please select an image!', 'error');
      return;
    }
    if (!this.owner?.id) {
      this.showMessage('Owner not found!', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.food.name);
    formData.append('type', this.food.type || '');
    formData.append('description', this.food.description || '');
    formData.append('price', this.food.price.toString());
    formData.append('weight', this.food.weight.toString());
    formData.append('active', this.food.active.toString());
    formData.append('ownerId', this.owner.id.toString());
    formData.append('file', this.selectedFile);

    this.http.post(`${this.baseUrl}/add`, formData).subscribe({
      next: () => {
        this.loadAllFood();
        this.resetForm();
        this.showMessage('Food added successfully!', 'success');
      },
      error: (err) => this.showMessage('Failed to add food: ' + (err.error?.message || err.message), 'error')
    });
  }

  // -------------------- UPDATE FOOD --------------------
  updateFood() {
    if (!this.food.id) {
      this.showMessage('Food ID missing!', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('id', this.food.id);
    formData.append('name', this.food.name);
    formData.append('type', this.food.type || '');
    formData.append('description', this.food.description || '');
    formData.append('price', this.food.price.toString());
    formData.append('weight', this.food.weight.toString());
    formData.append('active', this.food.active.toString());
    formData.append('ownerId', this.owner.id.toString());
    if (this.selectedFile) formData.append('file', this.selectedFile);

    this.http.post(`${this.baseUrl}/edit`, formData, { responseType: 'text' }).subscribe({
      next: () => {
        this.loadAllFood();
        this.resetForm();
        this.showMessage('Food updated successfully!', 'success');
      },
      error: (err) => this.showMessage('Failed to update food: ' + err.message, 'error')
    });
  }

  // -------------------- EDIT & DELETE --------------------
  editFood(f: any) {
    this.food = { ...f };
    this.isEditing = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteFood(id: any) {
    if (!confirm('Are you sure you want to delete?')) return;

    this.http.delete(`${this.baseUrl}/delete/${id}`, { responseType: 'text' }).subscribe({
      next: () => {
        this.loadAllFood();
        this.showMessage('Food deleted successfully!', 'success');
      },
      error: (err) => this.showMessage('Failed to delete food: ' + err.message, 'error')
    });
  }

  // -------------------- FORM & MESSAGE --------------------
  resetForm() {
    this.food = { id: '', name: '', type: '', description: '', price: '', weight: 0, active: true };
    this.isEditing = false;
    this.selectedFile = null;
  }

  showMessage(msg: string, type: 'success' | 'error') {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => this.message = '', 3000);
  }
}
