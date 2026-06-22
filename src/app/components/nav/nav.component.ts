import { Component, EventEmitter, Output, computed, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
})
export class NavComponent {
  private cart = inject(CartService);

  @Output() cartClick = new EventEmitter<void>();

  cartCount = computed(() => this.cart.totalCount());
}
