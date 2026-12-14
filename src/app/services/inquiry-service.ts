import { inject, Service } from '@angular/core';
import { Inquiry } from '../models/inquiry';
import { SupabaseService } from './supabase-service';

@Service()
export class InquiryService {
  private readonly supabase = inject(SupabaseService);

  async create(inquiry: Inquiry): Promise<void> {
    await this.supabase.addInquiry(inquiry);
  }
}
