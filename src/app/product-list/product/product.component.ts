import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  @Input() product!: Product;

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private router: Router
  ) {}

  get discountedPrice(): number {
    return this.product.price * (1 - this.product.discount / 100);
  }

  isWishlisted(): boolean {
    return this.wishlistService.isWishlisted(this.product.id);
  }

  addToCart(event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(this.product);
  }

  toggleWishlist(event: Event): void {
    event.stopPropagation();
    this.wishlistService.toggle(this.product);
  }

  goToDetail(): void {
    this.router.navigate(['/product', this.product.id]);
  }
}
