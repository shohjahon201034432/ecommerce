import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  rating: number;
  isOnSale?: boolean;
  salePercentage?: number;
  isNewArrival?: boolean;
  inStock: boolean;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [NgIf, NgFor, CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<Product>();
  @Output() productClick = new EventEmitter<Product>();

  isHovered = false;

  // $event parametrini qabul qiladi va hodisani tarqalishini to'xtatadi.
  onAddToCart(event: Event) {
    event.stopPropagation(); // Bu satr juda muhim! U ota-elementdagi (click) hodisasini oldini oladi.
    this.addToCart.emit(this.product);
  }

  onProductClick() {
    this.productClick.emit(this.product);
  }

  generateStars(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i < rating ? 1 : 0);
  }

  getDiscountPercentage(): number {
    if (this.product.originalPrice && this.product.price < this.product.originalPrice) {
      return Math.round(((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100);
    }
    return 0;
  }
}