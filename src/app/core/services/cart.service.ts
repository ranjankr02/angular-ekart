import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  cartCount$ = this.cartItems$.pipe(
    map(items => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  cartTotal$ = this.cartItems$.pipe(
    map(items => items.reduce((sum, item) => {
      const discountedPrice = item.product.price * (1 - item.product.discount / 100);
      return sum + discountedPrice * item.quantity;
    }, 0))
  );

  get cartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  addToCart(product: Product): void {
    const current = this.cartItemsSubject.value;
    const existing = current.find(i => i.product.id === product.id);
    if (existing) {
      this.cartItemsSubject.next(
        current.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      );
    } else {
      this.cartItemsSubject.next([...current, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: number): void {
    this.cartItemsSubject.next(
      this.cartItemsSubject.value.filter(i => i.product.id !== productId)
    );
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this.cartItemsSubject.next(
      this.cartItemsSubject.value.map(i =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    );
  }

  clearCart(): void {
    this.cartItemsSubject.next([]);
  }

  isInCart(productId: number): boolean {
    return this.cartItemsSubject.value.some(i => i.product.id === productId);
  }
}
