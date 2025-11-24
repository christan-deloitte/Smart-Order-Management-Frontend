// src/app/core/order.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';

/** Shape of an order item returned by the backend */
export interface OrderItem {
  productId: number;
  quantity: number;
}

/** Order model */
export interface Order {
  id: number;
  transactionId: number;
  totalAmount: number;
  paymentMode: string;
  products: OrderItem[];
}

/**
 * Service that talks to the Spring‑Boot order endpoints:
 *   GET    /orders               – list all orders
 *   GET    /orders/{id}          – single order
 *   POST   /orders               – create new order
 *   PUT    /orders/{id}          – update (e.g., change status)
 */
@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly base = '/orders';

  constructor(private api: ApiService) {}

  /** GET all orders */
  getAllOrders(): Observable<Order[]> {
    return this.api.get<Order[]>(this.base);
  }

  /** GET a single order by its id */
  getOrderById(id: number): Observable<Order> {
    return this.api.get<Order>(`${this.base}/${id}`);
  }

  /** POST a new order – payload contains only the items */

  createOrder(payload: {
    products: { productId: number; quantity: number }[];
    paymentMode: string;
  }): Observable<Order> {
    return this.api.post<Order>(this.base, payload);
  }

  /** PUT updates – currently used for status changes */
  updateOrder(id: number, changes: Partial<Order>): Observable<Order> {
    return this.api.put<Order>(`${this.base}/${id}`, changes);
  }

  /** (optional) DELETE an order – not required for the UI now */
  deleteOrder(id: number): Observable<void> {
    return this.api.delete<void>(`${this.base}/${id}`);
  }
}
