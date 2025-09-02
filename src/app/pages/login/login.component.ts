import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule, HttpClientModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  isLogging: boolean = false;
  loginError: string = '';
  loginSuccess: string = '';

  constructor(
    private router: Router,
    private http: HttpClient,
    private authService: AuthService
  ) {}

onLogin() {
  if (!this.username || !this.password) {
    this.loginError = '❌ Please enter both username and password';
    return;
  }

  this.isLogging = true;
  this.loginError = '';
  this.loginSuccess = '';

  const payload = { username: this.username, password: this.password };

  this.http.post<any>('https://test.autmdu.in/api/auth/login', payload)
    .subscribe({
      next: (res) => {
        this.isLogging = false;
        this.loginSuccess = '✅ Login successful!';

        // Store full user info including store_name
        const user: User = {
          id: res.id,
          username: res.username,
          role: res.role,
          name: res.name,
          email: res.email,
          phone_number: res.phoneNumber,
          address: res.address,
          store_name: res.storeName // <-- make sure backend sends this
        };

        // Save in localStorage
        localStorage.setItem('user', JSON.stringify(user));

        // Update AuthService
        this.authService.setCurrentUser(user);

        // Redirect based on role
        setTimeout(() => {
          if (user.role === 'ADMIN') {
            this.router.navigate(['/admin-dashboard']);
          } else {
            this.router.navigate(['/categories']);
          }
        }, 500);
      },
      error: (err) => {
        this.isLogging = false;
        this.loginError = '❌ Login failed: ' + (err.error?.message || err.message);
      }
    });
}


}
