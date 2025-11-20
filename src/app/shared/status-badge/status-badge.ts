import { Component, Input } from '@angular/core';

export type Status = 'SUCCESS' | 'PENDING' | 'CANCELLED' | 'FAILED';

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.html',
  styleUrls: ['./status-badge.css'],
  standalone: true,
})
export class StatusBadgeComponent {
  @Input() status!: Status;

  get badgeClass(): string {
    switch (this.status) {
      case 'SUCCESS':
        return 'badge-success';
      case 'PENDING':
        return 'badge-pending';
      case 'FAILED':
        return 'badge-failed';
      case 'CANCELLED':
      default:
        return 'badge-cancelled';
    }
  }
}
