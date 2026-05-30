import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../core/models/product.model';
import { ProductService } from '../core/services/product.service';

@Component({
  selector: 'product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  categoryTitle = 'All Products';
  currentSort = 'popularity';

  priceFilters: string[] = [];
  ratingFilters: string[] = [];
  discountFilters: string[] = [];
  selectedBrands: string[] = [];
  onlyInStock = false;

  sortOptions = [
    { label: 'Popularity', value: 'popularity' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Rating', value: 'rating' },
    { label: 'Discount', value: 'discount' },
  ];

  constructor(private productService: ProductService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const category = params['category'];
      if (category) {
        this.categoryTitle = category;
        this.productService.getProductsByCategory(category).subscribe(p => {
          this.allProducts = p;
          this.applyFilters();
        });
      } else {
        this.route.queryParams.subscribe(qp => {
          const search = qp['search'];
          if (search) {
            this.categoryTitle = `Results for "${search}"`;
            this.productService.searchProducts(search).subscribe(p => {
              this.allProducts = p;
              this.applyFilters();
            });
          } else {
            this.categoryTitle = 'All Products';
            this.productService.getProducts().subscribe(p => {
              this.allProducts = p;
              this.applyFilters();
            });
          }
        });
      }
    });
  }

  get availableBrands(): string[] {
    return [...new Set(this.allProducts.map(p => p.brand))].sort();
  }

  toggleFilter(type: 'price' | 'rating' | 'discount', value: string): void {
    const arr = type === 'price' ? this.priceFilters : type === 'rating' ? this.ratingFilters : this.discountFilters;
    const idx = arr.indexOf(value);
    if (idx > -1) arr.splice(idx, 1); else arr.push(value);
    this.applyFilters();
  }

  toggleBrand(brand: string): void {
    const idx = this.selectedBrands.indexOf(brand);
    if (idx > -1) this.selectedBrands.splice(idx, 1); else this.selectedBrands.push(brand);
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.allProducts];

    if (this.onlyInStock) result = result.filter(p => p.inStock);

    if (this.priceFilters.length > 0) {
      result = result.filter(p => {
        const dp = p.price * (1 - p.discount / 100);
        return this.priceFilters.some(f => {
          if (f === 'under10k') return dp < 10000;
          if (f === '10k-30k') return dp >= 10000 && dp < 30000;
          if (f === '30k-60k') return dp >= 30000 && dp < 60000;
          if (f === 'above60k') return dp >= 60000;
          return false;
        });
      });
    }

    if (this.ratingFilters.length > 0) {
      result = result.filter(p =>
        this.ratingFilters.some(f => {
          if (f === '4plus') return p.rating >= 4;
          if (f === '3plus') return p.rating >= 3;
          return false;
        })
      );
    }

    if (this.discountFilters.length > 0) {
      result = result.filter(p =>
        this.discountFilters.some(f => {
          if (f === '10plus') return p.discount >= 10;
          if (f === '20plus') return p.discount >= 20;
          if (f === '30plus') return p.discount >= 30;
          return false;
        })
      );
    }

    if (this.selectedBrands.length > 0) {
      result = result.filter(p => this.selectedBrands.includes(p.brand));
    }

    this.filteredProducts = this.sortProducts(result);
  }

  sortBy(value: string): void {
    this.currentSort = value;
    this.filteredProducts = this.sortProducts([...this.filteredProducts]);
  }

  private sortProducts(products: Product[]): Product[] {
    switch (this.currentSort) {
      case 'price_asc': return products.sort((a, b) => (a.price * (1 - a.discount / 100)) - (b.price * (1 - b.discount / 100)));
      case 'price_desc': return products.sort((a, b) => (b.price * (1 - b.discount / 100)) - (a.price * (1 - a.discount / 100)));
      case 'rating': return products.sort((a, b) => b.rating - a.rating);
      case 'discount': return products.sort((a, b) => b.discount - a.discount);
      default: return products.sort((a, b) => b.ratingCount - a.ratingCount);
    }
  }

  hasBrand(brand: string): boolean { return this.selectedBrands.includes(brand); }
  hasFilter(type: string, value: string): boolean {
    if (type === 'price') return this.priceFilters.includes(value);
    if (type === 'rating') return this.ratingFilters.includes(value);
    if (type === 'discount') return this.discountFilters.includes(value);
    return false;
  }

  clearFilters(): void {
    this.priceFilters = [];
    this.ratingFilters = [];
    this.discountFilters = [];
    this.selectedBrands = [];
    this.onlyInStock = false;
    this.applyFilters();
  }

  get hasActiveFilters(): boolean {
    return this.priceFilters.length > 0 || this.ratingFilters.length > 0 ||
           this.discountFilters.length > 0 || this.selectedBrands.length > 0 || this.onlyInStock;
  }
}
