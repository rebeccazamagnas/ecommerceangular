import { Injectable, signal, computed } from '@angular/core';
import { Movie } from '../models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<{ movie: Movie; qty: number }[]>([]);
  readonly totalQty = computed(() => this.items().reduce((s, i) => s + i.qty, 0));
  readonly totalPrice = computed(() => this.items().reduce((s, i) => s + i.qty * i.movie.price, 0));
  get snapshot() { return this.items(); }

  add(movie: Movie) {
    const arr = [...this.items()];
    const idx = arr.findIndex(i => i.movie.id === movie.id);
    if (idx >= 0) arr[idx] = { movie, qty: arr[idx].qty + 1 };
    else arr.push({ movie, qty: 1 });
    this.items.set(arr);
  }
  remove(movieId: number) {
    this.items.set(this.items().filter(i => i.movie.id !== movieId));
  }
  clear() { this.items.set([]); }
}
