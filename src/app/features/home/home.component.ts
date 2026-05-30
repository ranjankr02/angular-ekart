import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription, interval } from 'rxjs';
import { Category, Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  banners = [
    { title: 'Biggest Sale of the Year', subtitle: 'Up to 70% off on Electronics', cta: 'Shop Electronics', link: '/products/category/Mobiles', bg: '#ff6f61', textColor: '#fff' },
    { title: 'New Fashion Arrivals', subtitle: 'Trending styles for every season', cta: 'Explore Fashion', link: '/products/category/Fashion', bg: '#2c3e50', textColor: '#fff' },
    { title: 'Best Deals on Laptops', subtitle: 'Top brands at unbeatable prices', cta: 'Shop Laptops', link: '/products/category/Laptops', bg: '#1a237e', textColor: '#fff' },
  ];
  currentBanner = 0;
  private bannerInterval!: Subscription;

  categories: Category[] = [];
  dealProducts: Product[] = [];
  featuredProducts: Product[] = [];
  mobileProducts: Product[] = [];

  timeLeft = { hours: 0, minutes: 0, seconds: 0 };
  private timerSub!: Subscription;
  private dealEndTime!: Date;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.startBannerRotation();
    this.startDealTimer();
    this.productService.getCategories().subscribe(c => this.categories = c);
    this.productService.getDealProducts().subscribe(p => this.dealProducts = p.slice(0, 6));
    this.productService.getFeaturedProducts().subscribe(p => this.featuredProducts = p.slice(0, 8));
    this.productService.getProductsByCategory('Mobiles').subscribe(p => this.mobileProducts = p.slice(0, 6));
  }

  ngOnDestroy(): void {
    this.bannerInterval?.unsubscribe();
    this.timerSub?.unsubscribe();
  }

  private startBannerRotation(): void {
    this.bannerInterval = interval(4000).subscribe(() => {
      this.currentBanner = (this.currentBanner + 1) % this.banners.length;
    });
  }

  private startDealTimer(): void {
    this.dealEndTime = new Date();
    this.dealEndTime.setHours(23, 59, 59, 0);
    this.updateTimer();
    this.timerSub = interval(1000).subscribe(() => this.updateTimer());
  }

  private updateTimer(): void {
    const diff = this.dealEndTime.getTime() - Date.now();
    if (diff > 0) {
      this.timeLeft = {
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000)
      };
    }
  }

  setBanner(index: number): void {
    this.currentBanner = index;
  }

  navigateTo(link: string): void {
    this.router.navigateByUrl(link);
  }

  addToCart(product: Product, event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(product);
  }

  toggleWishlist(product: Product, event: Event): void {
    event.stopPropagation();
    this.wishlistService.toggle(product);
  }

  isWishlisted(id: number): boolean {
    return this.wishlistService.isWishlisted(id);
  }

  discountedPrice(product: Product): number {
    return product.price * (1 - product.discount / 100);
  }

  pad(n: number): string {
    return n.toString().padStart(2, '0');
  }
}
