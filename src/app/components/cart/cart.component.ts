import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  private cart = inject(CartService);

  @Input() open = false;
  @Output() closeRequest = new EventEmitter<void>();

  items = this.cart.items;
  totalPrice = this.cart.totalPrice;
  checkedOut = signal(false);

  decrease(productId: string): void {
    this.cart.decrease(productId);
  }

  add(productId: string): void {
    const item = this.items().find((i) => i.product.id === productId);
    if (item) this.cart.add(item.product);
  }

  remove(productId: string): void {
    this.cart.remove(productId);
  }

  checkout(): void {
    if (this.items().length === 0) return;
    this.checkedOut.set(true);
  }

  newOrder(): void {
    this.cart.clear();
    this.checkedOut.set(false);
    this.closeRequest.emit();
  }
}
