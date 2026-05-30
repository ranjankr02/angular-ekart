import { Component, OnInit } from '@angular/core';
import { Category } from '../core/models/product.model';
import { ProductService } from '../core/services/product.service';

@Component({
  selector: 'menu-header',
  templateUrl: './menu-header.component.html',
  styleUrls: ['./menu-header.component.css']
})
export class MenuHeaderComponent implements OnInit {
  categories: Category[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getCategories().subscribe(c => this.categories = c);
  }
}
