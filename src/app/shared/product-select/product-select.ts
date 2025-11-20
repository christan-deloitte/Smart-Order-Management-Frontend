import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../core/services/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-select',
  imports: [CommonModule],
  templateUrl: './product-select.html',
  styleUrls: ['./product-select.css'],
})
export class ProductSelectComponent {
  @Input() products: Product[] = [];
  @Input() selectedProductId!: number | null;
  @Output() selectedProductIdChange = new EventEmitter<number | null>();

  onChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    const id = value ? Number(value) : null;
    this.selectedProductIdChange.emit(id);
  }

  onSelectedProductChange(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    const value = select?.value ?? '';
    const id = value ? Number(value) : null;
    this.selectedProductIdChange.emit(id);
  }
}
