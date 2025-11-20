// src/app/core/payment.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';

/** Payment model (adjust fields to match your backend) */
export interface Payment {
  id: number;
  orderId: number;
  amount: number;
  paymentMode: string;
  date: string; // ISO date string
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
}

/**
 * Service for the payment endpoints:
 *   GET /payments          – all payments
 *   (additional POST/PUT can be added later)
 */
@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly base = '/payments';

  constructor(private api: ApiService) {}

  /** GET all payments */
  getAllPayments(): Observable<Payment[]> {
    return this.api.get<Payment[]>(this.base + '/all');
  }
  /** GET all payments — unwrap when the backend returns a wrapper like { data: Payment[] } or { payments: Payment[] } */
  getAllPaymentsUnwrapped(): Observable<Payment[]> {
    return new Observable<Payment[]>((subscriber) => {
      this.api.get<any>(this.base + '/all').subscribe({
        next: (res) => {
          console.log(res);
          if (Array.isArray(res)) {
            subscriber.next(res);
          } else if (res && Array.isArray(res.data)) {
            subscriber.next(res.data);
          } else if (res && Array.isArray(res.payments)) {
            subscriber.next(res.payments);
          } else {
            subscriber.error(new Error('Unexpected response shape for payments'));
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });
    });
  }
  /** (placeholder) Create a payment – not used in the UI yet */
  // createPayment(payload: any): Observable<Payment> {
  //   return this.api.post<Payment>(this.base, payload);
  // }
}
