// src/app/products/product-form/product-form.component.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css'],
})
export class ProductFormComponent {
  readonly pageTitle = signal('Add New Product');

  // Simple form model (template‑driven)
  product = {
    name: '',
    description: '',
    price: null as number | null,
    quantity: 0 as number,
    category: '',
    sku: '',
    discount: 0 as number,
  };

  // UI state (optional)
  isSaving = false;
  errorMsg = '';

  constructor(private productSrv: ProductService, private router: Router) {}

  /** Submit the form */
  onSubmit(): void {
    if (!this.product.name) {
      this.errorMsg = 'Name is required';
      return;
    }

    this.isSaving = true;
    this.errorMsg = '';

    const payload = {
      id: 0,
      name: this.product.name,
      description: this.product.description?.trim() || undefined,
      price: this.product.price ?? undefined,
      category: this.product.category,
      quantity: this.product.quantity,
      sku: this.product.sku,
      discount: this.product.discount,
    };

    this.productSrv.createProduct(payload).subscribe({
      next: () => {
        this.isSaving = false;
        // after creating, go back to the list
        this.router.navigate(['/products']);
      },
      error: (err) => {
        this.isSaving = false;
        this.errorMsg = err.message || 'Failed to create product';
      },
    });
  }

  /** Cancel → back to list */
  onCancel(): void {
    this.router.navigate(['/products']);
  }
}
