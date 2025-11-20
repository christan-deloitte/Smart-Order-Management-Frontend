import { Component, inject, Inject, Input, OnInit } from '@angular/core';
import { Payment } from '../../core/services/payment';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../core/services/payment';

@Component({
  selector: 'app-payment-history',
  standalone: true,
  templateUrl: './payment-history.html',
  imports: [StatusBadgeComponent, CommonModule],
  styleUrls: ['./payment-history.css'],
})
export class PaymentHistoryComponent implements OnInit {
  paymentService = inject(PaymentService);
  payments: Payment[] = [];

  ngOnInit(): void {
    this.paymentService.getAllPaymentsUnwrapped().subscribe((data) => {
      this.payments = data;
      console.log('Payments from Backend: ' + this.payments);
    });
  }
}
