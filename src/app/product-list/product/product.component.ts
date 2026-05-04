import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  @Input()
  product: {
    id: number;
    name: string;
    price: number;
    rating: number;
    color: string;
    discount: number;
    inStock: boolean;
    imageURL?: string;

  };

}
