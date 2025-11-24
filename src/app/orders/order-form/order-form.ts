import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Order, OrderService } from '../../core/services/order';
import { Product, ProductService } from '../../core/services/product';
import { ProductSelectComponent } from '../../shared/product-select/product-select';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface OrderItem {
  productId: number | null;
  quantity: number;
}

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.html',
  imports: [ProductSelectComponent, FormsModule, CommonModule],
  styleUrls: ['./order-form.css'],
  standalone: true,
})
export class OrderFormComponent implements OnInit {
  products: Product[] = [];
  items: { productId: number; quantity: number }[] = [];
  paymentMode: string = '';

  constructor(private productService: ProductService, private orderService: OrderService) {}
  /** Load all products for dropdown */
  ngOnInit(): void {
    this.productService.getAllProductsUnwrapped().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => console.error('Failed to load products', err),
    });
  }

  addItem(): void {
    this.items.push({ productId: 0, quantity: 1 });
  }

  removeItem(idx: number): void {
    this.items.splice(idx, 1);
  }

  submit(): void {
    if (!this.paymentMode || this.items.length === 0) {
      alert('Please select payment mode and add at least one item.');
      return;
    }

    const payload = {
      products: this.items.map((i) => ({
        productId: i.productId as number,
        quantity: i.quantity,
      })),
      paymentMode: this.paymentMode,
    };

    this.orderService.createOrder(payload).subscribe({
      next: (order: Order) => {
        alert(`Order created successfully! Transaction ID: ${order.transactionId}`);
        this.resetForm();
      },
      error: (err) => console.error('Failed to create order', err),
    });
  }

  /** Reset form after successful submission */
  private resetForm(): void {
    this.items = [];
    this.paymentMode = '';
    this.addItem();
  }
}
