import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { SupabaseService } from '../services/supabase-service';
import { Login } from './login';

describe('Login', () => {
  const signIn = vi.fn<(...args: [string, string]) => Promise<void>>();
  const navigateByUrl = vi.fn<(...args: [string]) => Promise<boolean>>();

  beforeEach(async () => {
    signIn.mockReset().mockResolvedValue(undefined);
    navigateByUrl.mockReset().mockResolvedValue(true);

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        {
          provide: SupabaseService,
          useValue: {
            authReady: signal(true),
            initializationError: signal(''),
            user: signal(null),
            signIn,
          },
        },
        { provide: Router, useValue: { navigateByUrl } },
      ],
    }).compileComponents();
  });

  it('renders the login form with accessible email and password fields', () => {
    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Prijava');
    expect(element.querySelector('input[type="email"]')).toBeTruthy();
    expect(element.querySelector('input[autocomplete="current-password"]')).toBeTruthy();
  });

  it('signs in and navigates to courses', async () => {
    const fixture = TestBed.createComponent(Login);
    const component = fixture.componentInstance;
    component.model.set({ email: 'plesac@example.com', password: 'secure-password' });

    await component.onSubmit(new Event('submit') as SubmitEvent);

    expect(signIn).toHaveBeenCalledWith('plesac@example.com', 'secure-password');
    expect(navigateByUrl).toHaveBeenCalledWith('/tecajevi');
  });
});
