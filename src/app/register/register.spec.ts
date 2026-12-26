import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { SupabaseService } from '../services/supabase-service';
import { Register } from './register';

describe('Register', () => {
  const signUp = vi.fn<(...args: [string, string]) => Promise<boolean>>();

  beforeEach(async () => {
    signUp.mockReset().mockResolvedValue(true);

    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [
        provideRouter([]),
        {
          provide: SupabaseService,
          useValue: {
            initializationError: signal(''),
            user: signal(null),
            signUp,
          },
        },
      ],
    }).compileComponents();
  });

  it('renders the registration form', () => {
    const fixture = TestBed.createComponent(Register);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Registracija');
    expect(element.querySelector('input[type="email"]')).toBeTruthy();
    expect(element.querySelector('#register-confirm-password')).toBeTruthy();
  });

  it('creates an account through Supabase and navigates when a session is returned', async () => {
    const navigateByUrl = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const component = TestBed.createComponent(Register).componentInstance;
    component.model.set({
      email: 'plesac@example.com',
      password: 'secure-password',
      confirmPassword: 'secure-password',
    });

    await component.onSubmit(new Event('submit') as SubmitEvent);

    expect(signUp).toHaveBeenCalledWith('plesac@example.com', 'secure-password');
    expect(navigateByUrl).toHaveBeenCalledWith('/tecajevi');
  });

  it('rejects mismatched passwords without calling Supabase', async () => {
    const component = TestBed.createComponent(Register).componentInstance;
    component.model.set({
      email: 'plesac@example.com',
      password: 'secure-password',
      confirmPassword: 'different-password',
    });

    await component.onSubmit(new Event('submit') as SubmitEvent);

    expect(signUp).not.toHaveBeenCalled();
    expect(component.errorMessage()).toContain('Lozinke se ne podudaraju');
  });
});
