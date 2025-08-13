import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModelGroup } from '@angular/forms';

interface FooterLink {
  name: string;
  url: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  imports: [FormsModule, NgFor],
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {

  footerSections: FooterSection[] = [
    {
      title: 'Shop',
      links: [
        { name: 'New Arrivals', url: '/new-arrivals' },
        { name: 'Women', url: '/women' },
        { name: 'Men', url: '/men' },
        { name: 'Accessories', url: '/accessories' },
        { name: 'Sale', url: '/sale' }
      ]
    },
    {
      title: 'Customer Care',
      links: [
        { name: 'Contact Us', url: '/contact' },
        { name: 'Size Guide', url: '/size-guide' },
        { name: 'Shipping Info', url: '/shipping' },
        { name: 'Returns', url: '/returns' },
        { name: 'FAQ', url: '/faq' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', url: '/about' },
        { name: 'Careers', url: '/careers' },
        { name: 'Press', url: '/press' },
        { name: 'Sustainability', url: '/sustainability' },
        { name: 'Privacy Policy', url: '/privacy' }
      ]
    }
  ];

  socialLinks: SocialLink[] = [
    { name: 'Facebook', icon: 'fab fa-facebook-f', url: 'https://facebook.com' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://instagram.com' },
    { name: 'Twitter', icon: 'fab fa-twitter', url: 'https://twitter.com' },
    { name: 'Pinterest', icon: 'fab fa-pinterest-p', url: 'https://pinterest.com' },
    { name: 'YouTube', icon: 'fab fa-youtube', url: 'https://youtube.com' }
  ];

  newsletterEmail = '';
  currentYear = new Date().getFullYear();

  onNewsletterSubmit() {
    if (this.newsletterEmail) {
      console.log('Newsletter subscription:', this.newsletterEmail);
      // Add newsletter subscription logic here
      this.showSuccessMessage();
      this.newsletterEmail = '';
    }
  }

  private showSuccessMessage() {
    // Simple success notification
    const notification = document.createElement('div');
    notification.className = 'newsletter-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-check-circle"></i>
        <span>Thank you for subscribing to our newsletter!</span>
      </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 4000);
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}