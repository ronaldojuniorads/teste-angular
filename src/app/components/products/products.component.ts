import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { PRODUCTS } from '../../models/products.data';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  private cart = inject(CartService);

  products = PRODUCTS;
  items = this.cart.items;

  quantityOf(productId: string): number {
    return this.items().find((i) => i.product.id === productId)?.quantity ?? 0;
  }

  add(product: Product): void {
    this.cart.add(product);
  }

  decrease(productId: string): void {
    this.cart.decrease(productId);
  }
}
