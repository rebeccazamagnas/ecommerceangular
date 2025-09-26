import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  imports: [FormsModule, TranslateModule],
  template: `
  <div class="max-w-md mx-auto card">
    <h2 class="text-xl font-bold mb-4">{{ 'auth.register' | translate }}</h2>
    <form (ngSubmit)="submit()" #f="ngForm" class="space-y-3">
      <div>
        <label>{{ 'auth.name' | translate }}</label>
        <input name="name" [(ngModel)]="model.name" required />
      </div>
      <div>
        <label>{{ 'auth.email' | translate }}</label>
        <input name="email" [(ngModel)]="model.email" required />
      </div>
      <div>
        <label>{{ 'auth.password' | translate }}</label>
        <input name="password" type="password" [(ngModel)]="model.password" required />
      </div>
      <button type="submit" class="btn btn-primary w-full">{{ 'auth.create' | translate }}</button>
      <p class="text-sm text-red-600" *ngIf="error">{{ error }}</p>
    </form>
  </div>
  `
})
export class RegisterComponent {
  auth = inject(AuthService);
  router = inject(Router);
  model = { name: '', email: '', password: '' };
  error = '';

  submit() {
    this.auth.register(this.model).subscribe({
      next: (res) => { this.auth.setSession(res); this.router.navigateByUrl('/'); },
      error: (err) => this.error = err?.error?.error || 'Register failed'
    });
  }
}
