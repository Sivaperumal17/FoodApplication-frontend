// Contact page component with contact form
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="contact-page fade-in">
      <div class="container">
        <div class="page-header">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div class="contact-content">
          <div class="contact-form">
            <div class="form-card card">
              <h3>Send us a Message</h3>
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Name</label>
                    <input 
                      type="text" 
                      class="form-input"
                      formControlName="name"
                      placeholder="Your full name"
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
                      <span *ngIf="contactForm.get('email')?.errors?.['required']">Email is required</span>
                      <span *ngIf="contactForm.get('email')?.errors?.['email']">Please enter a valid email</span>
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Subject</label>
                  <input 
                    type="text" 
                    class="form-input"
                    formControlName="subject"
                    placeholder="What is this about?"
                    [class.error]="isFieldInvalid('subject')"
                  />
                  <div class="error-message" *ngIf="isFieldInvalid('subject')">
                    Subject is required
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Message</label>
                  <textarea 
                    class="form-input"
                    formControlName="message"
                    rows="6"
                    placeholder="Tell us how we can help you..."
                    [class.error]="isFieldInvalid('message')"
                  ></textarea>
                  <div class="error-message" *ngIf="isFieldInvalid('message')">
                    Message is required
                  </div>
                </div>

                <div class="success-message" *ngIf="submitSuccess">
                  {{ submitSuccess }}
                </div>

                <button 
                  type="submit" 
                  class="btn submit-btn"
                  [disabled]="contactForm.invalid || isSubmitting"
                >
                  <span *ngIf="!isSubmitting">Send Message</span>
                  <span *ngIf="isSubmitting" class="loading-text">
                    <span class="loading"></span>
                    Sending...
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div class="contact-info">
            <div class="info-card card">
              <h3>Get in Touch</h3>
              <div class="contact-details">
                <div class="contact-item">
                  <div class="contact-icon">📍</div>
                  <div class="contact-text">
                    <h4>Address</h4>
                    <p>123 Food Street, Bangalore, Karnataka 560001</p>
                  </div>
                </div>

                <div class="contact-item">
                  <div class="contact-icon">📞</div>
                  <div class="contact-text">
                    <h4>Phone</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>

                <div class="contact-item">
                  <div class="contact-icon">📧</div>
                  <div class="contact-text">
                    <h4>Email</h4>
                     <p>info&#64;foodhub.com</p>
                  </div>
                </div>

                <div class="contact-item">
                  <div class="contact-icon">⏰</div>
                  <div class="contact-text">
                    <h4>Hours</h4>
                    <p>Mon-Sun: 9:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="faq-card card">
              <h3>Frequently Asked Questions</h3>
              <div class="faq-list">
                <div class="faq-item">
                  <h4>How long does delivery take?</h4>
                  <p>Most orders are delivered within 30-45 minutes.</p>
                </div>
                <div class="faq-item">
                  <h4>What payment methods do you accept?</h4>
                  <p>We accept cash on delivery, credit/debit cards, and UPI payments.</p>
                </div>
                <div class="faq-item">
                  <h4>Is there a minimum order amount?</h4>
                  <p>Yes, the minimum order amount is ₹150 for delivery orders.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-page {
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

    .contact-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 40px;
      align-items: start;
    }

    .form-card,
    .info-card,
    .faq-card {
      padding: 30px;
      margin-bottom: 30px;
    }

    .form-card h3,
    .info-card h3,
    .faq-card h3 {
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

    .contact-details {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }

    .contact-icon {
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

    .contact-text h4 {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
    }

    .contact-text p {
      color: #666;
      line-height: 1.5;
    }

    .faq-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .faq-item {
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .faq-item h4 {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }

    .faq-item p {
      color: #666;
      line-height: 1.5;
      margin: 0;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .contact-page {
        padding: 20px 0;
      }

      .page-header h1 {
        font-size: 32px;
      }

      .contact-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .form-card,
      .info-card,
      .faq-card {
        padding: 24px;
      }
    }
  `]
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  submitSuccess = '';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.submitSuccess = '';

      // Simulate form submission
      setTimeout(() => {
        this.isSubmitting = false;
        this.submitSuccess = 'Thank you for your message! We\'ll get back to you soon.';
        this.contactForm.reset();
      }, 2000);
    }
  }
}