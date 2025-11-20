import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../core/services/order';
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
  @Input() products: Product[] = [];

  items: OrderItem[] = [];

  constructor(private orderSrv: OrderService, private router: Router) {}

  ngOnInit(): void {
    this.addItem(); // start with one line
  }

  addItem(): void {
    this.items.push({ productId: null, quantity: 1 });
  }

  removeItem(idx: number): void {
    this.items.splice(idx, 1);
  }

  submit(): void {
    // prevent submitting items with no product selected
    if (this.items.some((i) => i.productId === null)) {
      // TODO: show validation message to the user
      return;
    }

    const payload = {
      items: this.items.map((i) => ({
        productId: i.productId as number,
        quantity: i.quantity,
      })),
    };
    this.orderSrv.createOrder(payload).subscribe(() => {
      this.router.navigate(['/orders']);
    });
  }
}
