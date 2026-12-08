import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Course, CourseListSchema } from '../models/course';
import { environment } from '../../environments/environment';
import { CourseService } from './course-service';

describe('CourseService', () => {
  let service: CourseService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(CourseService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should fetch courses from the configured API', async () => {
    const courses: Course[] = [
      {
        id: 1,
        title: 'Početni tečaj',
        description: 'Tečaj standardnih i latino plesova.',
        time: '20:00',
        day: '2026-12-01',
        location: 'Ilica 168',
        price: 45,
      },
    ];

    await TestBed.tick();
    httpTesting
      .expectOne(`${environment.API_URL.replace(/\/$/, '')}/api/courses`)
      .flush(courses);
    httpTesting.expectOne(`${environment.API_URL.replace(/\/$/, '')}/api/courses/private`).flush({
      id: 999,
      title: 'Private lessons',
      description: '',
      time: '',
      day: '',
      location: '',
      price: 45,
    });
    await TestBed.tick();

    expect(service.courses.value()).toEqual(courses);
  });

  it('should reject a course with a missing required field', async () => {
    await TestBed.tick();
    httpTesting.expectOne(`${environment.API_URL.replace(/\/$/, '')}/api/courses`).flush([]);
    httpTesting.expectOne(`${environment.API_URL.replace(/\/$/, '')}/api/courses/private`).flush({
      id: 999,
      title: 'Private lessons',
      description: '',
      time: '',
      day: '',
      location: '',
      price: 45,
    });

    const result = CourseListSchema.safeParse([
      {
        id: 1,
        title: 'Početni tečaj',
      },
    ]);

    expect(result.success).toBe(false);
  });
});
