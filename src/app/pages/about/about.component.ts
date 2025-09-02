// About page component with company information
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="about-page fade-in">
      <div class="container">
        <!-- Hero Section -->
        <section class="about-hero">
          <div class="hero-content">
            <h1>About FoodHub</h1>
            <p class="hero-subtitle">
              We're passionate about connecting food lovers with their favorite restaurants 
              and delivering exceptional dining experiences right to your doorstep.
            </p>
          </div>
          <div class="hero-image">
            <img src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800" 
                 alt="About FoodHub" />
          </div>
        </section>

        <!-- Mission Section -->
        <section class="mission-section">
          <div class="section-content">
            <h2>Our Mission</h2>
            <p>
              At FoodHub, we believe that great food should be accessible to everyone, everywhere. 
              Our mission is to bridge the gap between hungry customers and amazing restaurants, 
              making food delivery fast, reliable, and enjoyable.
            </p>
          </div>
        </section>

        <!-- Values Section -->
        <section class="values-section">
          <h2 class="section-title">Our Values</h2>
          <div class="values-grid">
            <div class="value-card">
              <div class="value-icon">🎯</div>
              <h3>Quality First</h3>
              <p>We partner only with restaurants that meet our high standards for food quality and safety.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">⚡</div>
              <h3>Speed & Reliability</h3>
              <p>Fast delivery times and reliable service you can count on, every single time.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">🤝</div>
              <h3>Customer Focus</h3>
              <p>Your satisfaction is our priority. We listen, adapt, and continuously improve.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We're committed to eco-friendly packaging and supporting local businesses.</p>
            </div>
          </div>
        </section>

        <!-- Stats Section -->
        <section class="stats-section">
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-number">10K+</div>
              <div class="stat-label">Happy Customers</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">500+</div>
              <div class="stat-label">Partner Restaurants</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">50K+</div>
              <div class="stat-label">Orders Delivered</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">25+</div>
              <div class="stat-label">Cities Served</div>
            </div>
          </div>
        </section>

        <!-- Team Section -->
        <section class="team-section">
          <h2 class="section-title">Meet Our Team</h2>
          <div class="team-grid">
            <div class="team-member">
              <div class="member-image">
                <img src="https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400" 
                     alt="CEO" />
              </div>
              <h4>Rajesh Kumar</h4>
              <p>CEO & Founder</p>
            </div>
            <div class="team-member">
              <div class="member-image">
                <img src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400" 
                     alt="CTO" />
              </div>
              <h4>Priya Sharma</h4>
              <p>CTO</p>
            </div>
            <div class="team-member">
              <div class="member-image">
                <img src="https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=400" 
                     alt="Head of Operations" />
              </div>
              <h4>Arjun Patel</h4>
              <p>Head of Operations</p>
            </div>
          </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section">
          <div class="cta-content">
            <h2>Ready to Order?</h2>
            <p>Join thousands of satisfied customers and experience the FoodHub difference today.</p>
            <a routerLink="/categories" class="btn">Start Ordering</a>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .about-page {
      padding: 40px 0;
    }

    .about-hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      margin-bottom: 80px;
    }

    .hero-content h1 {
      font-size: 48px;
      font-weight: 700;
      color: #333;
      margin-bottom: 20px;
    }

    .hero-subtitle {
      font-size: 20px;
      color: #666;
      line-height: 1.6;
    }

    .hero-image img {
      width: 100%;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }

    .mission-section {
      text-align: center;
      margin-bottom: 80px;
      padding: 60px 40px;
      background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
      border-radius: 16px;
      color: white;
    }

    .mission-section h2 {
      font-size: 36px;
      font-weight: 600;
      margin-bottom: 24px;
    }

    .mission-section p {
      font-size: 18px;
      line-height: 1.7;
      max-width: 800px;
      margin: 0 auto;
      opacity: 0.95;
    }

    .values-section {
      margin-bottom: 80px;
    }

    .section-title {
      text-align: center;
      font-size: 36px;
      font-weight: 600;
      margin-bottom: 50px;
      color: #333;
    }

    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .value-card {
      text-align: center;
      padding: 40px 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
      transition: transform 0.3s ease;
    }

    .value-card:hover {
      transform: translateY(-8px);
    }

    .value-icon {
      font-size: 48px;
      margin-bottom: 20px;
    }

    .value-card h3 {
      font-size: 22px;
      font-weight: 600;
      color: #333;
      margin-bottom: 16px;
    }

    .value-card p {
      color: #666;
      line-height: 1.6;
    }

    .stats-section {
      background: #f8f9fa;
      padding: 60px 40px;
      border-radius: 16px;
      margin-bottom: 80px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 40px;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      font-size: 48px;
      font-weight: 700;
      color: #ff6b35;
      margin-bottom: 8px;
    }

    .stat-label {
      font-size: 16px;
      color: #666;
      font-weight: 500;
    }

    .team-section {
      margin-bottom: 80px;
    }

    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .team-member {
      text-align: center;
      padding: 30px 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    }

    .member-image {
      width: 120px;
      height: 120px;
      margin: 0 auto 20px;
      border-radius: 50%;
      overflow: hidden;
      border: 4px solid #ff6b35;
    }

    .member-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .team-member h4 {
      font-size: 20px;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }

    .team-member p {
      color: #666;
      font-size: 16px;
    }

    .cta-section {
      text-align: center;
      padding: 60px 40px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      color: white;
    }

    .cta-content h2 {
      font-size: 36px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    .cta-content p {
      font-size: 18px;
      margin-bottom: 30px;
      opacity: 0.9;
    }

    .cta-section .btn {
      background: white;
      color: #667eea;
      font-weight: 600;
    }

    .cta-section .btn:hover {
      background: #f8f9fa;
      transform: translateY(-2px);
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
      .about-page {
        padding: 20px 0;
      }

      .about-hero {
        grid-template-columns: 1fr;
        gap: 30px;
        text-align: center;
        margin-bottom: 50px;
      }

      .hero-content h1 {
        font-size: 32px;
      }

      .hero-subtitle {
        font-size: 16px;
      }

      .mission-section {
        padding: 40px 20px;
        margin-bottom: 50px;
      }

      .mission-section h2 {
        font-size: 28px;
      }

      .mission-section p {
        font-size: 16px;
      }

      .values-section,
      .team-section {
        margin-bottom: 50px;
      }

      .section-title {
        font-size: 28px;
        margin-bottom: 30px;
      }

      .stats-section {
        padding: 40px 20px;
        margin-bottom: 50px;
      }

      .stat-number {
        font-size: 36px;
      }

      .cta-section {
        padding: 40px 20px;
      }

      .cta-content h2 {
        font-size: 28px;
      }

      .cta-content p {
        font-size: 16px;
      }
    }
  `]
})
export class AboutComponent {}