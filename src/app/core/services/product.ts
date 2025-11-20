// src/app/core/product.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';
import { Order } from './order';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price?: number;
  discount: number;
  quantity: number;
  category: string;
  sku: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly base = '/products';

  constructor(private api: ApiService) {}

  /** GET all products */
  getAllProducts(): Observable<Product[]> {
    return this.api.get<Product[]>(this.base + '/all');
  }

  getAllProductsUnwrapped(): Observable<Product[]> {
    return new Observable<Product[]>((subscriber) => {
      this.api.get<any>(this.base + '/all').subscribe({
        next: (res) => {
          console.log(res);
          if (Array.isArray(res)) {
            subscriber.next(res);
          } else if (res && Array.isArray(res.data)) {
            subscriber.next(res.data);
          } else if (res && Array.isArray(res.products)) {
            subscriber.next(res.products);
          } else {
            subscriber.error(new Error('Unexpected response shape for Products'));
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });
    });
  }

  /** GET a single product */
  getProductById(id: number): Observable<Product> {
    return this.api.get<Product>(`${this.base}/${id}`);
  }

  /** POST a new product – used by the product‑form component */
  createProduct(payload: Product): Observable<Product> {
    return this.api.post<Product>(this.base, payload);
  }
}
