import { Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SupabaseService } from '../services/supabase-service';

@Component({
  selector: 'app-nav',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  readonly supabase = inject(SupabaseService);
  readonly signOutError = signal('');

  async signOut(): Promise<void> {
    this.signOutError.set('');
    try {
      await this.supabase.signOut();
    } catch (error) {
      console.error('Unable to sign out.', error);
      this.signOutError.set('Odjava trenutno nije moguća. Pokušajte ponovno.');
    }
  }
}
