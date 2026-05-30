import { Component } from '@angular/core';
import { Order } from '../../core/models/product.model';

@Component({
  selector: 'app-user-orders',
  templateUrl: './user-orders.component.html',
  styleUrls: ['./user-orders.component.css']
})
export class UserOrdersComponent {
  orders: Order[] = [
    {
      id: 'ORD1716001234',
      items: [
        { product: { id: 1, name: 'iPhone 14 Pro Max', price: 134900, rating: 4.5, ratingCount: 12840, color: 'Black', discount: 8, inStock: true, imageURL: 'https://m.media-amazon.com/images/I/61Brhn4WBIL._SX679_.jpg', category: 'Mobiles', brand: 'Apple', description: '' }, quantity: 1 }
      ],
      totalAmount: 124108,
      status: 'delivered',
      createdAt: new Date('2024-12-10'),
      paymentMethod: 'UPI'
    },
    {
      id: 'ORD1716009876',
      items: [
        { product: { id: 13, name: 'HP Pavilion 15', price: 67990, rating: 4.2, ratingCount: 9823, color: 'Silver', discount: 12, inStock: true, imageURL: 'https://placehold.co/400x300/34495e/ffffff?text=HP+Pavilion+15', category: 'Laptops', brand: 'HP', description: '' }, quantity: 1 }
      ],
      totalAmount: 59831,
      status: 'shipped',
      createdAt: new Date('2025-01-15'),
      paymentMethod: 'Credit Card'
    }
  ];

  statusColor(status: string): string {
    const map: any = { delivered: '#388e3c', shipped: '#1976d2', confirmed: '#ff9f00', pending: '#ff9f00', cancelled: '#d32f2f' };
    return map[status] || '#666';
  }
}
