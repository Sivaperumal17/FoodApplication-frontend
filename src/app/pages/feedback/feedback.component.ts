// Feedback page component for user reviews and ratings
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="feedback-page fade-in">
      <div class="container">
        <div class="page-header">
          <h1>Share Your Feedback</h1>
          <p>Help us improve by sharing your experience with FoodHub</p>
        </div>

        <div class="feedback-content">
          <div class="feedback-form">
            <div class="form-card card">
              <h3>Rate Your Experience</h3>
              <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()">
                <div class="form-group">
                  <label class="form-label">Name</label>
                  <input 
                    type="text" 
                    class="form-input"
                    formControlName="name"
                    placeholder="Your name"
                    [class.error]="isFieldInvalid('name')"
                  />
                  <div class="error-message" *ngIf="isFieldInvalid('name')">
                    Name is required
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input 
                    type="email" 
                    class="form-input"
                    formControlName="email"
                    placeholder="Your email address"
                    [class.error]="isFieldInvalid('email')"
                  />
                  <div class="error-message" *ngIf="isFieldInvalid('email')">
                    <span *ngIf="feedbackForm.get('email')?.errors?.['required']">Email is required</span>
                    <span *ngIf="feedbackForm.get('email')?.errors?.['email']">Please enter a valid email</span>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Overall Rating</label>
                  <div class="rating-input">
                    <div class="stars">
                      <span 
                        *ngFor="let star of [1,2,3,4,5]; let i = index"
                        class="star"
                        [class.active]="selectedRating >= star"
                        (click)="setRating(star)"
                      >⭐</span>
                    </div>
                    <span class="rating-text">{{ getRatingText() }}</span>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Feedback Category</label>
                  <select 
                    class="form-input"
                    formControlName="category"
                    [class.error]="isFieldInvalid('category')"
                  >
                    <option value="">Select a category</option>
                    <option value="food-quality">Food Quality</option>
                    <option value="delivery">Delivery Service</option>
                    <option value="website">Website Experience</option>
                    <option value="customer-service">Customer Service</option>
                    <option value="other">Other</option>
                  </select>
                  <div class="error-message" *ngIf="isFieldInvalid('category')">
                    Please select a category
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Your Feedback</label>
                  <textarea 
                    class="form-input"
                    formControlName="message"
                    rows="6"
                    placeholder="Tell us about your experience..."
                    [class.error]="isFieldInvalid('message')"
                  ></textarea>
                  <div class="error-message" *ngIf="isFieldInvalid('message')">
                    Please share your feedback
                  </div>
                </div>

                <div class="success-message" *ngIf="submitSuccess">
                  {{ submitSuccess }}
                </div>

                <button 
                  type="submit" 
                  class="btn submit-btn"
                  [disabled]="feedbackForm.invalid || isSubmitting"
                >
                  <span *ngIf="!isSubmitting">Submit Feedback</span>
                  <span *ngIf="isSubmitting" class="loading-text">
                    <span class="loading"></span>
                    Submitting...
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div class="feedback-info">
            <div class="info-card card">
              <h3>Why Your Feedback Matters</h3>
              <div class="info-content">
                <div class="info-item">
                  <div class="info-icon">💡</div>
                  <div>
                    <h4>Improve Service</h4>
                    <p>Your feedback helps us identify areas for improvement and enhance our service quality.</p>
                  </div>
                </div>

                <div class="info-item">
                  <div class="info-icon">🍽️</div>
                  <div>
                    <h4>Better Food Options</h4>
                    <p>Tell us about your food preferences so we can partner with restaurants you love.</p>
                  </div>
                </div>

                <div class="info-item">
                  <div class="info-icon">⚡</div>
                  <div>
                    <h4>Faster Delivery</h4>
                    <p>Help us optimize our delivery routes and reduce wait times.</p>
                  </div>
                </div>

                <div class="info-item">
                  <div class="info-icon">🎯</div>
                  <div>
                    <h4>Better Experience</h4>
                    <p>Shape the future of FoodHub by sharing what matters most to you.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="testimonials-card card">
              <h3>What Others Say</h3>
              <div class="testimonial">
                <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                <p>"Amazing service! Food arrived hot and fresh. Will definitely order again."</p>
                <span class="testimonial-author">- Riya S.</span>
              </div>

              <div class="testimonial">
                <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                <p>"Great variety of restaurants and super fast delivery. Highly recommended!"</p>
                <span class="testimonial-author">- Arjun M.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feedback-page {
      padding: 40px 0;
    }

    .page-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .page-header h1 {
      font-size: 42px;
      font-weight: 700;
      color: #333;
      margin-bottom: 16px;
    }

    .page-header p {
      font-size: 18px;
      color: #666;
      max-width: 600px;
      margin: 0 auto;
    }

    .feedback-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 40px;
      align-items: start;
    }

    .form-card,
    .info-card,
    .testimonials-card {
      padding: 30px;
      margin-bottom: 30px;
    }

    .form-card h3,
    .info-card h3,
    .testimonials-card h3 {
      font-size: 24px;
      font-weight: 600;
      color: #333;
      margin-bottom: 24px;
      border-bottom: 2px solid #ff6b35;
      padding-bottom: 8px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    .rating-input {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .stars {
      display: flex;
      gap: 4px;
    }

    .star {
      font-size: 24px;
      cursor: pointer;
      transition: transform 0.2s ease;
      filter: grayscale(1);
    }

    .star.active {
      filter: grayscale(0);
    }

    .star:hover {
      transform: scale(1.2);
    }

    .rating-text {
      font-weight: 500;
      color: #666;
    }

    .submit-btn {
      width: 100%;
      font-size: 18px;
      padding: 16px;
      margin-top: 20px;
    }

    .loading-text {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    .info-content {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .info-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }

    .info-icon {
      font-size: 24px;
      width: 40px;
      height: 40px;
      background: #fff2ee;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .info-item h4 {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
    }

    .info-item p {
      color: #666;
      line-height: 1.5;
      margin: 0;
    }

    .testimonial {
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 16px;
    }

    .testimonial:last-child {
      margin-bottom: 0;
    }

    .testimonial-stars {
      margin-bottom: 8px;
      font-size: 16px;
    }

    .testimonial p {
      color: #555;
      line-height: 1.6;
      margin-bottom: 8px;
      font-style: italic;
    }

    .testimonial-author {
      font-size: 14px;
      color: #999;
      font-weight: 500;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .feedback-page {
        padding: 20px 0;
      }

      .page-header h1 {
        font-size: 32px;
      }

      .feedback-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .form-card,
      .info-card,
      .testimonials-card {
        padding: 24px;
      }

      .rating-input {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }
  `]
})
export class FeedbackComponent {
  feedbackForm: FormGroup;
  selectedRating = 0;
  isSubmitting = false;
  submitSuccess = '';

  constructor(private fb: FormBuilder) {
    this.feedbackForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      category: ['', [Validators.required]],
      message: ['', [Validators.required]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.feedbackForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  setRating(rating: number): void {
    this.selectedRating = rating;
  }

  getRatingText(): string {
    const ratingTexts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    return ratingTexts[this.selectedRating] || 'Not rated';
  }

  onSubmit(): void {
    if (this.feedbackForm.valid && this.selectedRating > 0) {
      this.isSubmitting = true;
      this.submitSuccess = '';

      // Simulate feedback submission
      setTimeout(() => {
        this.isSubmitting = false;
        this.submitSuccess = 'Thank you for your feedback! We appreciate your input and will use it to improve our service.';
        this.feedbackForm.reset();
        this.selectedRating = 0;
      }, 2000);
    }
  }
}