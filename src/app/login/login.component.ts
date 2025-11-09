import { Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CardModule,
    InputTextModule,
    CheckboxModule,
    ButtonModule,
    MessageModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  protected readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly validEmail = 'marcelo.santos@mindforge.com';
  private readonly validPassword = 'MindForge@2025';

  protected readonly loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [true],
  });

  private readonly submitted = signal(false);
  protected readonly statusMessage = signal('');

  protected readonly isInvalid = computed(() => {
    if (!this.submitted()) {
      return false;
    }

    return this.loginForm.invalid;
  });

  protected submit(): void {
    this.submitted.set(true);
    this.statusMessage.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.statusMessage.set('Por favor, revise os campos destacados.');
      return;
    }

    const { email, password, rememberMe } = this.loginForm.getRawValue();

    if (email?.toLowerCase() === this.validEmail && password === this.validPassword) {
      this.statusMessage.set(
        rememberMe
          ? `Bem-vindo de volta, ${email}! Seus dados foram lembrados.`
          : `Bem-vindo de volta, ${email}!`,
      );

      this.router.navigate(['/dashboard'], {
        queryParams: { section: 'dashboard' },
      });
      return;
    }

    this.statusMessage.set('Credenciais inválidas. Tente novamente.');
  }

  protected get emailControl() {
    return this.loginForm.get('email');
  }

  protected get passwordControl() {
    return this.loginForm.get('password');
  }
}

