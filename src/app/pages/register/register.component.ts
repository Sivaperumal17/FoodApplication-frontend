import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registrationForm: FormGroup;
  isRegistering = false;
  registerError = '';
  registerSuccess = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly http: HttpClient,
    private readonly router: Router
  ) {
    this.registrationForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      role: ['', Validators.required],
      address: [''],
      storeName: ['']
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registrationForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      this.isRegistering = true;
      this.registerError = '';
      this.registerSuccess = '';

      const payload = this.registrationForm.value;

      this.http.post('https://test.autmdu.in/api/auth/register', payload)
        .subscribe({
          next: (res: any) => {
            this.isRegistering = false;
            this.registerSuccess = '✅ Registration successful!';
            this.registrationForm.reset();

            // Redirect to login after successful registration
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1000);
          },
          error: (err) => {
            this.isRegistering = false;
            this.registerError = '❌ Registration failed: ' + (err.error?.message || err.message);
          }
        });

    } else {
      this.registerError = '❌ Please fill all required fields correctly';
    }
  }
}
