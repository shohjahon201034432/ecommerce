import { Component, OnInit } from '@angular/core';
import { Product, ProductCardComponent } from '../product-card/product-card.component';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [ProductCardComponent, NgIf, CommonModule],
  templateUrl: './product-grid.component.html',
  styleUrls: ['./product-grid.component.css'],
})
export class ProductGridComponent implements OnInit {
  trackByFn(index: number, item: Product) {
    return item.id; // Har bir mahsulot uchun noyob identifikator
  }
  products: Product[] = [
    {
      id: 1,
      name: 'Queen Anato Crest',
      category: 'New Arrival',
      price: 49,
      originalPrice: 69,
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2000',
      rating: 4,
      isOnSale: true,
      salePercentage: 29,
      isNewArrival: true,
      inStock: true
    },
    {
      id: 2,
      name: 'Bowie Jacket',
      category: 'New Arrival',
      price: 52,
      originalPrice: 79,
      imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=2000',
      rating: 4,
      isOnSale: true,
      salePercentage: 34,
      isNewArrival: true,
      inStock: true
    },
    {
      id: 3,
      name: 'The Trucker',
      category: 'Men',
      price: 32,
      originalPrice: 35,
      imageUrl: 'https://images.unsplash.com/photo-1596701072971-d6a11fe28114?q=80&w=2000',
      rating: 4,
      isOnSale: true,
      salePercentage: 9,
      isNewArrival: false,
      inStock: true
    },
    {
      id: 4,
      name: 'Marco Tank',
      category: 'New Arrival',
      price: 51,
      imageUrl: 'https://images.unsplash.com/photo-1627225492473-b68a98075775?q=80&w=2000',
      rating: 5,
      isOnSale: false,
      isNewArrival: true,
      inStock: true
    },
    {
      id: 5,
      name: 'Jack by Dakota',
      category: 'Women',
      price: 35,
      imageUrl: 'https://images.unsplash.com/photo-1515372138243-7f28243896b4?q=80&w=2000',
      rating: 5,
      isOnSale: false,
      isNewArrival: false,
      inStock: true
    },
    {
      id: 6,
      name: 'Mirko Artist Tee',
      category: 'Men',
      price: 45,
      imageUrl: 'https://images.unsplash.com/photo-1587840134442-99079a4057e9?q=80&w=2000',
      rating: 4,
      isOnSale: false,
      isNewArrival: false,
      inStock: true
    },
    {
      id: 7,
      name: 'Laurena Mini Dress',
      category: 'New Arrival',
      price: 35,
      imageUrl: 'https://images.unsplash.com/photo-1617137351657-33e9d0b5e94b?q=80&w=2000',
      rating: 5,
      isOnSale: false,
      isNewArrival: true,
      inStock: true
    },
    {
      id: 8,
      name: 'Wool Jacket',
      category: 'Women',
      price: 32,
      originalPrice: 64,
      imageUrl: 'https://images.unsplash.com/photo-1555543026-6a4a15995e86?q=80&w=2000',
      rating: 5,
      isOnSale: true,
      salePercentage: 50,
      isNewArrival: false,
      inStock: true
    }
  ];

  sectionTitle = 'Our Best Sellers';
  sectionSubtitle = 'BLACK FRIDAY DEALS';

  cartItems: Product[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  onAddToCart(product: Product) {
    this.cartItems.push(product);
    console.log('Added to cart:', product.name);
    this.showAddToCartNotification(product);
  }

  onProductClick(product: Product) {
    console.log('Product clicked:', product.name);
  }

  private showAddToCartNotification(product: Product) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-check-circle"></i>
        <span>${product.name} added to cart!</span>
      </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  viewCart() {
    console.log('Current cart items:', this.cartItems);
  }
}