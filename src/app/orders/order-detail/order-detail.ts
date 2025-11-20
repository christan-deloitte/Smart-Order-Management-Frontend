import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService, Order } from '../../core/services/order';
import { PaymentService, Payment } from '../../core/services/payment';
import { ProductService, Product } from '../../core/services/product';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.html',
  imports: [StatusBadgeComponent, CommonModule],
  styleUrls: ['./order-detail.css'],
  standalone: true,
})
export class OrderDetailComponent implements OnInit {
  order!: Order;
  productsMap = new Map<number, Product>();
  payments: Payment[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderSrv: OrderService,
    private paymentSrv: PaymentService,
    private productSrv: ProductService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOrder(id);
    this.loadProducts();
    this.loadPayments();
  }

  private loadOrder(id: number): void {
    this.orderSrv.getOrderById(id).subscribe((o) => (this.order = o));
  }

  private loadProducts(): void {
    this.productSrv.getAllProductsUnwrapped().subscribe((list) => {
      list.forEach((p) => this.productsMap.set(p.id, p));
    });
  }

  private loadPayments(): void {
    this.paymentSrv.getAllPayments().subscribe((p) => (this.payments = p));
  }

  getProductName(id: number): string {
    return this.productsMap.get(id)?.name ?? '—';
  }

  back(): void {
    this.router.navigate(['/orders']);
    console.log('Navigate Back');
  }
}
