import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Course } from '../models/course';
import { environment } from '../../environments/environment';
import { CourseService } from './course-service';
import { SupabaseService } from './supabase-service';

describe('CourseService', () => {
  let service: CourseService;
  let httpTesting: HttpTestingController;
  let mockCourses: Course[];

  beforeEach(() => {
    mockCourses = [];
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: SupabaseService,
          useValue: { getCourses: () => Promise.resolve(mockCourses) },
        },
      ],
    });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('should fetch courses through Supabase', async () => {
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

    mockCourses = courses;
    service = TestBed.inject(CourseService);
    httpTesting = TestBed.inject(HttpTestingController);
    await TestBed.tick();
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

  it('should expose a Supabase load error', async () => {
    const failure = new Error('Supabase request failed');
    TestBed.overrideProvider(SupabaseService, {
      useValue: { getCourses: () => Promise.reject(failure) },
    });
    service = TestBed.inject(CourseService);
    httpTesting = TestBed.inject(HttpTestingController);
    await TestBed.tick();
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
    expect(service.courses.error()).toBe(failure);
  });
});
