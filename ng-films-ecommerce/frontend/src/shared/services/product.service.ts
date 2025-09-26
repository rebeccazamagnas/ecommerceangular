import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { API_BASE } from '../../shared/api';
import { Movie } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  // headers com Authorization: Bearer <token>
  private authOpts() {
    let raw =
      localStorage.getItem('token') ??
      sessionStorage.getItem('token') ??
      '';
    const token = raw.trim().replace(/^"(.*)"$/, '$1'); // remove aspas acidentais
    return token
      ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) }
      : {};
  }

  list() { return this.http.get<Movie[]>(`${API_BASE}/movies`); }
  get(id: string | number) { return this.http.get<Movie>(`${API_BASE}/movies/${id}`); }

  create(m: Movie) {
    return this.http.post<Movie>(`${API_BASE}/movies`, m, this.authOpts());
  }
  update(id: string | number, m: Partial<Movie>) {
    return this.http.put<Movie>(`${API_BASE}/movies/${id}`, m, this.authOpts());
  }
  remove(id: string | number) {
    return this.http.delete<void>(`${API_BASE}/movies/${id}`, this.authOpts());
  }
}

