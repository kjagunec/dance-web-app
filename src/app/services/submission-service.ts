import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Submission } from '../models/submission';

@Service()
export class SubmissionService {
  private readonly http = inject(HttpClient);

  create(submission: Submission): Promise<void> {
    const url = `${environment.API_URL.replace(/\/$/, '')}/api/submissions`;
    return firstValueFrom(this.http.post<void>(url, submission));
  }
}
