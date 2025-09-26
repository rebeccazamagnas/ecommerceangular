import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE } from '../../shared/api';
import { User } from '../models';

interface LoginResponse { token: string; user: User; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<User | null>(this.readUser());
  constructor(private http: HttpClient) {}

  get user() { return this._user.asReadonly(); }
  isLoggedIn() { return !!localStorage.getItem('token'); }
  isAdmin() { return this._user()?.role === 'admin'; }

  register(payload: { name: string; email: string; password: string; role?: 'user' | 'admin' }) {
    return this.http.post<LoginResponse>(`${API_BASE}/auth/register`, payload);
  }
  login(payload: { email: string; password: string }) {
    return this.http.post<LoginResponse>(`${API_BASE}/auth/login`, payload);
  }
  setSession(res: LoginResponse) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
    this._user.set(res.user);
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this._user.set(null);
    location.href = '/';
  }
  private readUser(): User | null {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
  }
}
