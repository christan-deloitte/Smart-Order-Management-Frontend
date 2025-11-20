import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
  standalone: true,
})
export class HeaderComponent {
  constructor(private router: Router) {}

  goTo(route: string): void {
    this.router.navigate([route]);
  }
}
