import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Inquiry } from '../models/inquiry';

@Service()
export class InquiryService {
  private readonly http = inject(HttpClient);

  create(inquiry: Inquiry): Promise<void> {
    const url = `${environment.API_URL.replace(/\/$/, '')}/api/inquiries`;
    return firstValueFrom(this.http.post<void>(url, inquiry));
  }
}
