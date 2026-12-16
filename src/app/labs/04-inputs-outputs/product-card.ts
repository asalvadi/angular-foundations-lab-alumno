import { ChangeDetectionStrategy, Component } from '@angular/core';
import { input, output } from '@angular/core';

import type { Product } from '@shared/domain/product.models';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly favorite = input.required<boolean>();
  readonly favoriteChange = output<string>();

  changeFavorite(): void {
    this.favoriteChange.emit(this.product().id);
  }
}
