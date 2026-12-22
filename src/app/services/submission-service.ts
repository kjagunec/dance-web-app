import { inject, Service } from '@angular/core';
import { Submission } from '../models/submission';
import { SupabaseService } from './supabase-service';
import {Subject} from 'rxjs';

@Service()
export class SubmissionService {
  private readonly supabase = inject(SupabaseService);

  private submissions: Subject<Submission[]> = new Subject<Submission[]>();

  async create(submission: Submission): Promise<void> {
    await this.supabase.addSubmission(submission);
  }

  async checkSubmissionsByUser() {
    const submissions = await this.supabase.getSubmissionsByEmail();
    this.submissions.next(submissions);
  }

  getSubmissionsByUser() {
    return this.submissions;
  }
}
