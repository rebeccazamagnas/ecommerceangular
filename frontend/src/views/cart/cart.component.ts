import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../shared/services/cart.service';
import { NgFor, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [NgFor, NgIf, TranslateModule],
  template: `
    <h1 class="text-2xl font-bold mb-4">{{ 'cart.title' | translate }}</h1>

    <!-- Bloco principal: mostra itens quando houver; senão mostra o template 'empty' -->
    <ng-container *ngIf="cart.snapshot.length > 0; else empty">
      <div class="space-y-3">
        <div class="card flex items-center justify-between" *ngFor="let it of cart.snapshot">
          <div class="flex items-center gap-3">
            <img [src]="it.movie.imageUrl || 'assets/placeholder.jpg'"
                 class="w-16 h-16 object-cover rounded-xl" />
            <div>
              <div class="font-semibold">{{ it.movie.title }}</div>
              <div class="text-sm text-gray-600">
                x{{ it.qty }} — R$ {{ format2(it.movie.price * it.qty) }}
              </div>
            </div>
          </div>
          <button class="icon-btn" (click)="cart.remove(it.movie.id!)" aria-label="Remover item">🗑️</button>
        </div>

        <div class="text-right font-semibold">
          Total: R$ {{ format2(cart.totalPrice()) }}
        </div>

        <div class="flex justify-end gap-2 mt-4">
          <button class="btn btn-primary"
                  (click)="checkout()"
                  [disabled]="cart.snapshot.length === 0"
                  aria-label="Fechar compra">
            {{ 'cart.checkout' | translate }}
          </button>
        </div>
      </div>
    </ng-container>

    <!-- Carrinho vazio -->
    <ng-template #empty>
      <div class="text-gray-600">
        {{ 'cart.empty' | translate }}
      </div>
    </ng-template>

    <!-- ✅ Mensagem de sucesso FORA do bloco condicionado aos itens -->
    <div *ngIf="success()" class="mt-4 p-3 rounded bg-green-100 text-green-800">
      {{ 'cart.purchaseSuccess' | translate }}
    </div>
  `
})
export class CartComponent {
  cart = inject(CartService);
  success = signal(false);

  format2(n: number | null | undefined): string {
    return Number(n ?? 0).toFixed(2);
  }

  checkout() {
    this.success.set(true); 
    this.cart.clear();        // limpa o carrinho
      // mostra confirmação
    setTimeout(() => this.success.set(false), 3000); // opcional: some após 3s
  }
}
