import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-user-wishlist',
  templateUrl: './user-wishlist.component.html',
  styleUrls: ['./user-wishlist.component.css']
})
export class UserWishlistComponent {
  constructor(
    public wishlistService: WishlistService,
    private cartService: CartService,
    private router: Router
  ) {}

  get items(): Product[] { return this.wishlistService.items; }

  remove(product: Product): void { this.wishlistService.remove(product.id); }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.wishlistService.remove(product.id);
    this.router.navigate(['/cart']);
  }

  discountedPrice(product: Product): number {
    return product.price * (1 - product.discount / 100);
  }
}
