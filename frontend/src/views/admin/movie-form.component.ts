import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../shared/services/product.service';
import { UploadService } from '../../shared/services/upload.service';
import { NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

interface MovieForm {
  title: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
}

@Component({
  standalone: true,
  imports: [FormsModule, NgIf, TranslateModule],
  template: `
  <div class="max-w-2xl mx-auto card">
    <h2 class="text-xl font-bold mb-4">
      {{ isEdit ? ('movie.edit' | translate) : ('movie.new' | translate) }}
    </h2>

    <form (ngSubmit)="submit()" class="space-y-3">
      <div *ngIf="error" class="text-red-600 text-sm">{{ error }}</div>

      <div>
        <label>{{ 'movie.title' | translate }}</label>
        <input [(ngModel)]="model.title" name="title" required />
      </div>

      <div>
        <label>{{ 'movie.description' | translate }}</label>
        <textarea [(ngModel)]="model.description" name="description" required></textarea>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <label>{{ 'movie.price' | translate }}</label>
          <input type="number" step="0.01" [(ngModel)]="model.price" name="price" required />
        </div>
        <div>
          <label>{{ 'movie.stock' | translate }}</label>
          <input type="number" [(ngModel)]="model.stock" name="stock" required />
        </div>
      </div>

      <div>
        <label>{{ 'movie.image' | translate }}</label>
        <input type="file" (change)="onFile($event)" />

        <div class="mt-3" *ngIf="model.imageUrl as url">
          <p class="text-sm text-gray-600">{{ 'movie.preview' | translate }}</p>

          <div class="w-full h-64 bg-gray-100 rounded-xl animate-pulse" *ngIf="imgLoading"></div>

          <img
            [src]="url"
            class="w-full h-64 object-cover rounded-xl"
            (load)="imgLoading = false"
            (error)="imgLoading = false"
            [hidden]="imgLoading"
            alt="preview"
          />
        </div>
      </div>

      <div class="flex justify-end gap-2">
        <button type="button" class="btn btn-outline" (click)="router.navigateByUrl('/')">
          {{ 'common.cancel' | translate }}
        </button>
        <button class="btn btn-primary" [disabled]="saving">
          {{ isEdit ? ('common.save' | translate) : ('common.create' | translate) }}
        </button>
      </div>
    </form>
  </div>
  `
})
export class MovieFormComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  ps = inject(ProductService);
  up = inject(UploadService);

  isEdit = false;
  idNum: number | null = null;
  imgLoading = false;
  saving = false;
  error = '';

  model: MovieForm = {
    title: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: ''
  };

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.idNum = id != null ? Number(id) : null;
    this.isEdit = this.idNum !== null && !Number.isNaN(this.idNum);

    if (this.isEdit) {
      this.ps.get(this.idNum!).subscribe(m => {
        this.model = {
          title: m?.title ?? '',
          description: m?.description ?? '',
          price: Number(m?.price ?? 0),
          stock: Number(m?.stock ?? 0),
          imageUrl: m?.imageUrl ?? ''
        };
      });
    }
  }

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    this.imgLoading = true;

    this.up.upload(file).subscribe({
      next: (r) => {
        this.model.imageUrl = r?.url?.startsWith('http')
          ? r.url
          : `http://localhost:3000${r.url}`;
      },
      error: () => { this.imgLoading = false; },
      complete: () => { this.imgLoading = false; }
    });
  }

  submit() {
    this.saving = true;
    this.error = '';

    // payload enxuto e tipado
    const payload: Partial<MovieForm> = {
      title: this.model.title,
      description: this.model.description,
      price: Number(this.model.price),
      stock: Number(this.model.stock),
      imageUrl: this.model.imageUrl
    };

    const save$ = this.isEdit
      ? this.ps.update(this.idNum!, payload)   // ⇦ ID numérico no PUT
      : this.ps.create(payload as MovieForm);

    save$.subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (e) => {
        // útil para 401/403/validações
        console.error('Save error:', e, e?.error);
        this.error = e?.error?.message || e?.message || 'Erro ao salvar';
        this.saving = false;
      },
      complete: () => { this.saving = false; }
    });
  }
}
