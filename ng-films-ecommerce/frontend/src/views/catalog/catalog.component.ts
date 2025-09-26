import { Component, inject, OnDestroy } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ProductService } from '../../shared/services/product.service';
import { CartService } from '../../shared/services/cart.service';
import { AuthService } from '../../shared/services/auth.service';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  selector: 'app-catalog',
  imports: [NgFor, NgIf, AsyncPipe, RouterLink, TranslateModule],
  template: `
  <h1 class="text-2xl font-bold mb-4">{{ 'catalog.title' | translate }}</h1>

  <div *ngIf="loading" class="text-gray-600">Carregando...</div>
  <div *ngIf="error" class="text-red-600 break-all">{{ error }}</div>

  <div *ngIf="!loading && !error && (movies?.length === 0)" class="text-gray-600">
    Nenhum filme encontrado.
  </div>

  <div class="grid-catalog" *ngIf="!loading && !error && (movies?.length > 0)">
    <div class="card" *ngFor="let m of movies; trackBy: trackById">
      <img
        [src]="m.imageUrl || 'assets/placeholder.jpg'"
        alt=""
        class="w-full h-56 object-cover rounded-xl mb-3"
      />
      <div class="space-y-1">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold">{{ m.title }}</h3>
         <span class="badge">R$ {{ m?.price ?? 0 }}</span>


        </div>
        <p class="text-sm text-gray-600 line-clamp-3">{{ m.description }}</p>
        <p class="text-xs text-gray-500">
         <p class="text-xs text-gray-500">
  {{ 'catalog.created' | translate }}: {{ m?.createdAt }}
</p>
      
      </div>
      <div class="mt-3 flex items-center gap-2">
        <button class="btn btn-primary" (click)="cart.add(m)">
          <span>➕</span> {{ 'catalog.addToCart' | translate }}
        </button>
        <a *ngIf="auth.isAdmin()" [routerLink]="['/admin/movies', m.id, 'edit']" class="icon-btn" title="Edit"><span>✏️</span></a>
        <button *ngIf="auth.isAdmin()" class="icon-btn" (click)="confirmDelete(m.id!)" title="Delete"><span>🗑️</span></button>
      </div>
    </div>
  </div>

  <dialog #confirmDialog class="rounded-2xl p-0 shadow-xl">
    <div class="p-5">
      <h2 class="text-lg font-semibold mb-2">{{ 'catalog.deleteTitle' | translate }}</h2>
      <p class="text-sm text-gray-600">{{ 'catalog.deleteMsg' | translate }}</p>
      <div class="mt-4 flex justify-end gap-2">
        <button class="btn btn-outline" (click)="confirmDialog.close()">{{ 'common.cancel' | translate }}</button>
        <button class="btn btn-primary" (click)="doDelete()">{{ 'common.confirm' | translate }}</button>
      </div>
    </div>
  </dialog>
  `
})
export class CatalogComponent  implements OnDestroy{
  ps = inject(ProductService);
  cart = inject(CartService);
  auth = inject(AuthService);

  movies: any[] = [];
  loading = false;
  error = '';
  private toDeleteId: number | null = null;

  ngOnInit() {
    this.loading = true;
    this.ps.list().subscribe({
      next: (r: any[]) => {
        console.log('GET /movies ->', r);
        this.movies = (Array.isArray(r) ? r : []).map(x => ({
          id: x.id,
          title: x.title,
          price: Number(x.price ?? 0),
          description: x.description ?? '',
          imageUrl: x.imageUrl ?? '',
          createdAt: x.createdAt ? new Date(String(x.createdAt).replace(' ', 'T') + 'Z') : new Date()
        }));
        this.loading = false;
      },
      error: (e) => {
        console.error('GET /movies error:', e);
        this.error = e?.message || 'Erro ao carregar catálogo';
        this.loading = false;
      }
    });
  }

  trackById = (_: number, m: any) => m.id;

  confirmDelete(id: number) {
    this.toDeleteId = id;
    (document.querySelector('dialog') as HTMLDialogElement).showModal();
  }
  doDelete() {
    if (this.toDeleteId == null) return;
    this.ps.remove(this.toDeleteId).subscribe(() => {
      this.movies = this.movies.filter(m => m.id !== this.toDeleteId);
      (document.querySelector('dialog') as HTMLDialogElement).close();
      this.toDeleteId = null;
    });
  }

    ngOnDestroy(): void {}
}
