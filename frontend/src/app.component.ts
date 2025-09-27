import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf, AsyncPipe, UpperCasePipe } from '@angular/common';
import { AuthService } from './shared/services/auth.service';
import { TranslateService, TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIf, TranslateModule, AsyncPipe, UpperCasePipe],
  template: `
  <header class="header">
    <div class="max-w-6xl mx-auto flex items-center justify-between p-4">
      <a routerLink="/" class="text-xl font-extrabold">🎬 NG Films</a>
      <nav class="flex items-center gap-4">
        <a routerLink="/" routerLinkActive="active">{{ 'nav.catalog' | translate }}</a>
        <a *ngIf="auth.isAdmin()" routerLink="/admin/movies/new" class="btn btn-primary">
  + {{ 'movie.new' | translate }}
</a>

        <a *ngIf="auth.isLoggedIn()" routerLink="/cart" routerLinkActive="active">{{ 'nav.cart' | translate }}</a>
        <button class="icon-btn" (click)="switchLang()">{{ currentLang | uppercase }}</button>
        <button *ngIf="!auth.isLoggedIn()" class="btn btn-primary" routerLink="/auth/login">{{ 'nav.login' | translate }}</button>
        <button *ngIf="auth.isLoggedIn()" class="btn btn-outline" (click)="logout()">{{ 'nav.logout' | translate }}</button>
      </nav>
    </div>
  </header>
  <main class="max-w-6xl mx-auto p-4">
    <router-outlet></router-outlet>
  </main>
  `
})
export class AppComponent {
  auth = inject(AuthService);
  t = inject(TranslateService);
  get currentLang() { return this.t.currentLang || this.t.getDefaultLang() || 'pt'; }

  switchLang() {
    const next = this.currentLang === 'pt' ? 'en' : 'pt';
    this.t.use(next);
  }
  logout() { this.auth.logout(); }
}
