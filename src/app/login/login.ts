import { Component, inject, signal } from '@angular/core';
import { FormField, email, form, required, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../services/supabase-service';

@Component({
  selector: 'app-login',
  imports: [FormField, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly router = inject(Router);
  readonly supabase = inject(SupabaseService);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');
  readonly model = signal({ email: '', password: '' });
  readonly loginForm = form(this.model, (fields) => {
    required(fields.email, { message: 'Unesite adresu e-pošte.' });
    email(fields.email, { message: 'Unesite valjanu adresu e-pošte.' });
    required(fields.password, { message: 'Unesite lozinku.' });
  });

  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    await submit(this.loginForm, {
      action: async (fields) => {
        this.isSubmitting.set(true);
        this.errorMessage.set('');

        try {
          const credentials = fields().value();
          await this.supabase.signIn(credentials.email, credentials.password);
          await this.router.navigateByUrl('/tecajevi');
        } catch (error) {
          console.error('Unable to sign in.', error);
          this.errorMessage.set('Neuspješna prijava. Provjerite adresu e-pošte i lozinku.');
        } finally {
          this.isSubmitting.set(false);
        }
      },
      onInvalid: (fields) => {
        fields().markAsTouched();
        if (fields.email().invalid()) {
          fields.email().focusBoundControl();
        } else if (fields.password().invalid()) {
          fields.password().focusBoundControl();
        }
      },
    });
  }
}
