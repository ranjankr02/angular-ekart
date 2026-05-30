import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  wishlist$ = this.wishlistSubject.asObservable();

  wishlistCount$ = this.wishlist$.pipe(map(items => items.length));

  toggle(product: Product): void {
    const current = this.wishlistSubject.value;
    if (current.find(p => p.id === product.id)) {
      this.wishlistSubject.next(current.filter(p => p.id !== product.id));
    } else {
      this.wishlistSubject.next([...current, product]);
    }
  }

  isWishlisted(productId: number): boolean {
    return this.wishlistSubject.value.some(p => p.id === productId);
  }

  remove(productId: number): void {
    this.wishlistSubject.next(
      this.wishlistSubject.value.filter(p => p.id !== productId)
    );
  }

  get items(): Product[] {
    return this.wishlistSubject.value;
  }
}
