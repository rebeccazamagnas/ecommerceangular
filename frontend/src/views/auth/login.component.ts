import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink} from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [FormsModule, TranslateModule, RouterLink],
  template: `
  <div class="max-w-md mx-auto card">
    <h2 class="text-xl font-bold mb-4">{{ 'auth.login' | translate }}</h2>
    <form (ngSubmit)="submit()" #f="ngForm" class="space-y-3">
      <div>
        <label>{{ 'auth.email' | translate }}</label>
        <input name="email" [(ngModel)]="model.email" required />
      </div>
      <div>
        <label>{{ 'auth.password' | translate }}</label>
        <input name="password" type="password" [(ngModel)]="model.password" required />
      </div>
      <button type="submit" class="btn btn-primary w-full">{{ 'auth.login' | translate }}</button>
      <p class="text-sm mt-2"><a routerLink="/auth/register">{{ 'auth.noAccount' | translate }}</a></p>
      <p class="text-sm text-red-600" *ngIf="error">{{ error }}</p>
    </form>
  </div>
  `
})
export class LoginComponent {
  auth = inject(AuthService);
  router = inject(Router);
  model = { email: '', password: '' };
  error = '';

  submit() {
    this.auth.login(this.model).subscribe({
      next: (res) => { this.auth.setSession(res); this.router.navigateByUrl('/'); },
      error: (err) => this.error = err?.error?.error || 'Login failed'
    });
  }
}
