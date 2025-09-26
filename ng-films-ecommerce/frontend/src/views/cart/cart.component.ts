import { Component, inject } from '@angular/core';
import { CartService } from '../../shared/services/cart.service';
import { NgFor, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [NgFor, NgIf, TranslateModule],
  template: `
  <h1 class="text-2xl font-bold mb-4">{{ 'cart.title' | translate }}</h1>

  <div *ngIf="cart.snapshot.length === 0" class="text-gray-600">
    {{ 'cart.empty' | translate }}
  </div>

  <div class="space-y-3" *ngIf="cart.snapshot.length">
    <div class="card flex items-center justify-between" *ngFor="let it of cart.snapshot">
      <div class="flex items-center gap-3">
        <img [src]="it.movie.imageUrl || 'assets/placeholder.jpg'" class="w-16 h-16 object-cover rounded-xl" />
        <div>
          <div class="font-semibold">{{ it.movie.title }}</div>
          <div class="text-sm text-gray-600">
            x{{ it.qty }} — R$ {{ format2(it.movie.price * it.qty) }}
          </div>
        </div>
      </div>
      <button class="icon-btn" (click)="cart.remove(it.movie.id!)">🗑️</button>
    </div>

    <div class="text-right font-semibold">
      Total: R$ {{ format2(cart.totalPrice()) }}
    </div>
  </div>
  `
})
export class CartComponent {
  cart = inject(CartService);

  // 2 casas decimais sem usar pipe
  format2(n: number | null | undefined): string {
    return Number(n ?? 0).toFixed(2);
  }
}

