import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { Inquiry } from '../models/inquiry';
import { InquiryService } from './inquiry-service';

describe('InquiryService', () => {
  let service: InquiryService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(InquiryService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('posts the inquiry fields to /api/inquiries', async () => {
    const inquiry: Inquiry = {
      'e-mail': 'ana@example.com',
      name: 'Ana',
      surname: 'Horvat',
      phone: '+385 91 123 4567',
      text: 'Molim više informacija.',
    };

    const request = service.create(inquiry);
    const httpRequest = httpTesting.expectOne(
      `${environment.API_URL.replace(/\/$/, '')}/api/inquiries`,
    );

    expect(httpRequest.request.method).toBe('POST');
    expect(httpRequest.request.body).toEqual(inquiry);
    httpRequest.flush(null);
    await request;
  });
});
