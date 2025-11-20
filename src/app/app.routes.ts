// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { OrderListComponent } from './orders/order-list/order-list';
import { OrderFormComponent } from './orders/order-form/order-form';
import { OrderDetailComponent } from './orders/order-detail/order-detail';
import { PaymentHistoryComponent } from './payments/payment-history/payment-history';
import { ProductListComponent } from './products/product-list/product-list';
import { ProductFormComponent } from './products/product-form/product-form';

export const routes: Routes = [
  { path: '', redirectTo: 'orders', pathMatch: 'full' },
  { path: 'orders', component: OrderListComponent },
  { path: 'orders/create', component: OrderFormComponent },
  { path: 'orders/:id', component: OrderDetailComponent },
  { path: 'payments', component: PaymentHistoryComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'products/create', component: ProductFormComponent },
  { path: '**', redirectTo: 'orders' },
];
