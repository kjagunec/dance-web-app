import { Component, inject, signal } from '@angular/core';
import { FormField, email, form, required, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../services/supabase-service';

@Component({
  selector: 'app-register',
  imports: [FormField, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private readonly router = inject(Router);
  readonly supabase = inject(SupabaseService);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly model = signal({ email: '', password: '', confirmPassword: '' });
  readonly registerForm = form(this.model, (fields) => {
    required(fields.email, { message: 'Unesite adresu e-pošte.' });
    email(fields.email, { message: 'Unesite valjanu adresu e-pošte.' });
    required(fields.password, { message: 'Unesite lozinku.' });
    required(fields.confirmPassword, { message: 'Ponovite lozinku.' });
  });

  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    await submit(this.registerForm, {
      action: async (fields) => {
        const credentials = fields().value();
        this.errorMessage.set('');
        this.successMessage.set('');

        if (credentials.password.length < 6) {
          this.errorMessage.set('Lozinka mora sadržavati najmanje 6 znakova.');
          return;
        }

        if (credentials.password !== credentials.confirmPassword) {
          this.errorMessage.set('Lozinke se ne podudaraju.');
          return;
        }

        this.isSubmitting.set(true);
        try {
          const hasSession = await this.supabase.signUp(
            credentials.email,
            credentials.password,
          );

          if (hasSession) {
            await this.router.navigateByUrl('/tecajevi');
          } else {
            this.successMessage.set(
              'Registracija je uspješna. Provjerite svoju e-poštu kako biste potvrdili račun.',
            );
          }
        } catch (error) {
          console.error('Unable to register.', error);
          this.errorMessage.set('Registracija nije uspjela. Pokušajte ponovno.');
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
        } else if (fields.confirmPassword().invalid()) {
          fields.confirmPassword().focusBoundControl();
        }
      },
    });
  }
}
