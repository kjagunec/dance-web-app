import {inject, Service} from '@angular/core';
import {Submission} from '../models/submission';
import {SupabaseService} from './supabase-service';

@Service()
export class SubmissionService {
  private readonly supabase = inject(SupabaseService);

  async create(submission: Submission): Promise<void> {
    await this.supabase.addSubmission(submission);
  }

  async checkSubmissionsByUser() {
    return await this.supabase.getSubmissionsByEmail();
  }
}
