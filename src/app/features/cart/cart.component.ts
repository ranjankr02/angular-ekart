import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/product.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  constructor(public cartService: CartService, private router: Router) {}

  get items(): CartItem[] { return this.cartService.cartItems; }

  get subtotal(): number {
    return this.items.reduce((sum, item) => {
      return sum + item.product.price * (1 - item.product.discount / 100) * item.quantity;
    }, 0);
  }

  get totalDiscount(): number {
    return this.items.reduce((sum, item) => {
      return sum + item.product.price * (item.product.discount / 100) * item.quantity;
    }, 0);
  }

  get deliveryCharge(): number { return this.subtotal >= 500 ? 0 : 40; }
  get grandTotal(): number { return this.subtotal + this.deliveryCharge; }

  remove(productId: number): void { this.cartService.removeFromCart(productId); }
  increment(item: CartItem): void { this.cartService.updateQuantity(item.product.id, item.quantity + 1); }
  decrement(item: CartItem): void { this.cartService.updateQuantity(item.product.id, item.quantity - 1); }

  checkout(): void { this.router.navigate(['/checkout']); }
}
