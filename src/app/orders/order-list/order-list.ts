// example: OrderListComponent
import { Component, Input, OnInit } from '@angular/core';
import { OrderService, Order } from '../../core/services/order';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.html',
  imports: [StatusBadgeComponent, CommonModule, RouterModule],
  styleUrls: ['./order-list.css'],
  standalone: true,
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  router = new Router();

  constructor(private orderSrv: OrderService) {}

  ngOnInit(): void {
    this.orderSrv.getAllOrders().subscribe((data) => (this.orders = data));
  }

  viewDetail(orderId: string): void {
    // Navigate to the order detail page
    this.router.navigate(['/orders', orderId]);
  }

  public createOrder(): void {
    // TODO: Implement order creation logic here
    console.log('Create Order clicked');
  }
}
