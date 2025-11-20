// src/app/products/product-list/product-list.component.ts
import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService, Product } from '../../core/services/product';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
})
export class ProductListComponent implements OnInit {
  /** Title as a signal – optional, just to show the API usage */
  readonly title = signal('Product Catalog');

  /** Observable of the product array that the template consumes via async pipe */
  products$!: Observable<Product[]>;

  constructor(private productSrv: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  /** Refresh the product list */
  loadProducts(): void {
    this.products$ = this.productSrv.getAllProductsUnwrapped();
  }

  /** Navigate to the “add product” page */
  goToAdd(): void {
    // routerLink works in the template; this helper is for programmatic navigation if needed
  }
}
