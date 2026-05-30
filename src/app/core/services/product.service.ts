import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Category, Product } from '../models/product.model';
import { environment } from '../../../environments/environment';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from './mock-data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = environment.apiUrl;
  private useMock = true; // Toggle to false when .NET API is ready

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    if (this.useMock) return of(MOCK_PRODUCTS);
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  getProductById(id: number): Observable<Product | undefined> {
    if (this.useMock) return of(MOCK_PRODUCTS.find(p => p.id === id));
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    if (this.useMock) {
      const filtered = MOCK_PRODUCTS.filter(p =>
        p.category.toLowerCase() === category.toLowerCase()
      );
      return of(filtered);
    }
    return this.http.get<Product[]>(`${this.apiUrl}/products/category/${category}`);
  }

  searchProducts(query: string): Observable<Product[]> {
    if (this.useMock) {
      const q = query.toLowerCase();
      return of(MOCK_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      ));
    }
    return this.http.get<Product[]>(`${this.apiUrl}/products/search?q=${query}`);
  }

  getCategories(): Observable<Category[]> {
    if (this.useMock) return of(MOCK_CATEGORIES);
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  getFeaturedProducts(): Observable<Product[]> {
    if (this.useMock) return of(MOCK_PRODUCTS.filter(p => p.isFeatured));
    return this.http.get<Product[]>(`${this.apiUrl}/products/featured`);
  }

  getDealProducts(): Observable<Product[]> {
    if (this.useMock) return of(MOCK_PRODUCTS.filter(p => p.isDealOfDay));
    return this.http.get<Product[]>(`${this.apiUrl}/products/deals`);
  }
}
