import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  selectedImage = '';
  quantity = 1;
  pincode = '';
  deliveryMsg = '';
  activeTab: 'highlights' | 'specs' = 'highlights';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    public cartService: CartService,
    public wishlistService: WishlistService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.productService.getProductById(id).subscribe(p => {
        if (!p) { this.router.navigate(['/']); return; }
        this.product = p;
        this.selectedImage = p.imageURL;
      });
    });
  }

  get discountedPrice(): number {
    if (!this.product) return 0;
    return this.product.price * (1 - this.product.discount / 100);
  }

  get savings(): number {
    if (!this.product) return 0;
    return this.product.price - this.discountedPrice;
  }

  selectImage(url: string): void {
    this.selectedImage = url;
  }

  addToCart(): void {
    if (this.product) this.cartService.addToCart(this.product);
  }

  buyNow(): void {
    if (this.product) {
      this.cartService.addToCart(this.product);
      this.router.navigate(['/cart']);
    }
  }

  toggleWishlist(): void {
    if (this.product) this.wishlistService.toggle(this.product);
  }

  isWishlisted(): boolean {
    return this.product ? this.wishlistService.isWishlisted(this.product.id) : false;
  }

  checkDelivery(): void {
    if (this.pincode.length === 6) {
      this.deliveryMsg = `Delivery available in 2-4 days to ${this.pincode}`;
    } else {
      this.deliveryMsg = 'Please enter a valid 6-digit pincode';
    }
  }

  ratingStars(rating: number): string[] {
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'full' : i < rating ? 'half' : 'empty'
    );
  }
}
