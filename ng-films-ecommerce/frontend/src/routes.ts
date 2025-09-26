import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';
import { adminGuard } from './shared/guards/admin.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./views/catalog/catalog.component').then(m => m.CatalogComponent) },
  { path: 'cart', loadComponent: () => import('./views/cart/cart.component').then(m => m.CartComponent), canActivate: [authGuard] },
  { path: 'auth/login', loadComponent: () => import('./views/auth/login.component').then(m => m.LoginComponent) },
  { path: 'auth/register', loadComponent: () => import('./views/auth/register.component').then(m => m.RegisterComponent) },
  { path: 'admin/movies/new', loadComponent: () => import('./views/admin/movie-form.component').then(m => m.MovieFormComponent), canActivate: [adminGuard] },
  { path: 'admin/movies/:id/edit', loadComponent: () => import('./views/admin/movie-form.component').then(m => m.MovieFormComponent), canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
