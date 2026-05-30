import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '../models/product.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  get isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  constructor(private http: HttpClient) {
    const stored = localStorage.getItem('ekart_user');
    if (stored) {
      this.currentUserSubject.next(JSON.parse(stored));
    }
  }

  login(email: string, password: string): Observable<User> {
    // Mock login — replace with: return this.http.post<User>(`${this.apiUrl}/auth/login`, { email, password })
    const mockUser: User = { id: 1, name: 'Ranjan Kumar', email, phone: '9876543210' };
    localStorage.setItem('ekart_user', JSON.stringify(mockUser));
    this.currentUserSubject.next(mockUser);
    return of(mockUser);
  }

  register(name: string, email: string, password: string, phone: string): Observable<User> {
    // Mock register — replace with: return this.http.post<User>(`${this.apiUrl}/auth/register`, ...)
    const mockUser: User = { id: Date.now(), name, email, phone };
    localStorage.setItem('ekart_user', JSON.stringify(mockUser));
    this.currentUserSubject.next(mockUser);
    return of(mockUser);
  }

  logout(): void {
    localStorage.removeItem('ekart_user');
    this.currentUserSubject.next(null);
  }
}
