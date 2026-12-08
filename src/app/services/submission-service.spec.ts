import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { Submission } from '../models/submission';
import { SubmissionService } from './submission-service';

describe('SubmissionService', () => {
  let service: SubmissionService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(SubmissionService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('posts the course registration to /api/submissions', async () => {
    const payload: Submission = {
      'e-mail': 'ana@example.com',
      name: 'Ana',
      surname: 'Horvat',
      phone: '385911234567',
      courseId: 12,
      note: 'Napomena',
    };

    const request = service.create(payload);
    const httpRequest = httpTesting.expectOne(
      `${environment.API_URL.replace(/\/$/, '')}/api/submissions`,
    );

    expect(httpRequest.request.method).toBe('POST');
    expect(httpRequest.request.body).toEqual(payload);
    httpRequest.flush(null);
    await request;
  });
});
