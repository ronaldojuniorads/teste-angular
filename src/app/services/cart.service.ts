import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>([]);

  readonly items = this._items.asReadonly();

  readonly totalCount = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly totalPrice = computed(() =>
    this._items().reduce(
      (sum, item) => sum + item.quantity * item.product.price,
      0
    )
  );

  add(product: Product): void {
    const current = this._items();
    const existing = current.find((i) => i.product.id === product.id);

    if (existing) {
      this._items.set(
        current.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      this._items.set([...current, { product, quantity: 1 }]);
    }
  }

  decrease(productId: string): void {
    const current = this._items();
    const existing = current.find((i) => i.product.id === productId);
    if (!existing) return;

    if (existing.quantity <= 1) {
      this._items.set(current.filter((i) => i.product.id !== productId));
    } else {
      this._items.set(
        current.map((i) =>
          i.product.id === productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
      );
    }
  }

  remove(productId: string): void {
    this._items.set(this._items().filter((i) => i.product.id !== productId));
  }

  clear(): void {
    this._items.set([]);
  }
}
