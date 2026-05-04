import { Component } from '@angular/core';

@Component({
  selector: 'product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  addToCart: number = 10;
  name = 'iPhone 14 Pro Max';
  products = [
    {
      id: 1,
      name: 'iPhone 14 Pro Max',
      price: 70000,
      rating: 4.5,
      color: 'Black',
      discount: 8.5,
      inStock: false,
      imageURL: 'https://m.media-amazon.com/images/I/61Brhn4WBIL._SX679_.jpg'
    },
    {
      id: 2,
      name: 'Samsung Galaxy S23 Ultra',
      price: 65000,
      rating: 4.3,
      color: 'Green',
      discount: 10,
      inStock: true,
      imageURL: "https://m.media-amazon.com/images/I/61Q42RN9+9L._SX679_.jpg"
    },
    {
      id: 3,
      name: 'OnePlus 11',
      price: 50000,
      rating: 4.2,
      color: 'Black',
      discount: 15,
      inStock: true,
      imageURL: 'https://m.media-amazon.com/images/I/414+xRBltFL._SY300_SX300_QL70_FMwebp_.jpg'
    },
    {
      id: 4,
      name: 'Google Pixel 7 Pro',
      price: 60000,
      rating: 4.4,
      color: 'White',
      discount: 12,
      inStock: false,
      imageURL: 'https://m.media-amazon.com/images/I/51OFxuD1GgL._AC_UL320_.jpg'
    },
    {
      id: 5,
      name: 'Sony Xperia 1 IV',
      price: 75000,
      rating: 4.1,
      color: 'Purple',
      discount: 9,
      inStock: true,
      imageURL: '/assets/images/sony.png'
    },
    {
      id: 6,
      name: 'OnePlus Nord CE5',
      price: 50000,
      rating: 4.2,
      color: 'Black',
      discount: 15,
      inStock: true,
      imageURL: 'https://m.media-amazon.com/images/I/616ZzloUDIL._AC_UL320_.jpg'
    },
    {
      id: 7,
      name: 'Google Pixel 6a',
      price: 40000,
      rating: 4.0,
      color: 'White',
      discount: 18,
      inStock: true,
      imageURL: '/assets/images/pixel.png'
    },
    {
      id: 8,
      name: 'Sony Xperia 5 III',
      price: 55000,
      rating: 4.3,
      color: 'Purple',
      discount: 11,
      inStock: false,
      imageURL: '/assets/images/sony.png'
    },
    {
      id: 9,
      name: 'Samsung Galaxy A53',
      price: 30000,
      rating: 4.1,
      color: 'Green',
      discount: 20,
      inStock: true,
      imageURL: 'https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_UL320_.jpg'
    },
    {
      id: 10,
      name: 'iPhone SE (2022)',
      price: 35000,
      rating: 4.2,
      color: 'Black',
      discount: 17,
      inStock: true,
      imageURL: 'https://m.media-amazon.com/images/I/41SNWp8kYDL._AC_UL320_.jpg'
    },
    {
      id: 11,
      name: 'Motorola Edge 20',
      price: 28000,
      rating: 4.0,
      color: 'Blue',
      discount: 22,
      inStock: false,
      imageURL: 'https://m.media-amazon.com/images/I/61+H1b8lfLL._AC_UL320_.jpg'
    },
    {
      id: 12,
      name: 'Nokia X20',
      price: 25000,
      rating: 3.9,
      color: 'Gray',
      discount: 0,
      inStock: true,
      imageURL: 'https://m.media-amazon.com/images/I/51u1b1jvGDL._AC_UL320_.jpg'
    },
    {
      id: 13,
      name: 'Asus ROG Phone 5',
      price: 60000,
      rating: 4.4,
      color: 'Black',
      discount: 10,
      inStock: true,
      imageURL: 'https://m.media-amazon.com/images/I/81bc8mA3nKL._AC_UL320_.jpg'
    }
  ]



  onInputChange(event: any) {
    console.log(event);
    this.name = event.target.value;
  }

  addToCartDecrement() {
    if (this.addToCart > 0)
      this.addToCart--;
  }

  addToCartIncrement() {
    if (this.addToCart < 10)
      this.addToCart++;
  }

}
