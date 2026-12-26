import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Course } from '../models/course';
import { Submission } from '../models/submission';
import { CourseService } from '../services/course-service';
import { InquiryService } from '../services/inquiry-service';
import { SubmissionService } from '../services/submission-service';
import { SupabaseService } from '../services/supabase-service';
import { Form } from '../form/form';
import { Courses } from './courses';

describe('Courses', () => {
  let fixture: ComponentFixture<Courses>;
  const user = signal<{ email: string } | null>(null);
  const checkSubmissionsByUser = vi.fn<() => Promise<Submission[]>>();
  const course: Course = {
    id: 3,
    title: 'Početni tečaj',
    description: 'Početni plesni tečaj.',
    time: '20:00',
    day: 'Ponedjeljak',
    location: 'Ilica 168',
    price: '45',
  };
  const submission: Submission = {
    'e-mail': 'plesac@example.com',
    name: 'Ana',
    surname: 'Horvat',
    phone: 385911234567,
    courseId: 3,
    note: 'Početni tečaj',
  };

  beforeEach(async () => {
    user.set(null);
    checkSubmissionsByUser.mockReset().mockResolvedValue([]);

    await TestBed.configureTestingModule({
      imports: [Courses],
      providers: [
        provideRouter([]),
        {
          provide: CourseService,
          useValue: {
            courses: {
              isLoading: () => false,
              error: () => undefined,
              value: () => [course],
            },
            coursesPrivate: {
              isLoading: () => false,
              error: () => undefined,
              hasValue: () => false,
              value: () => [],
            },
            reload: vi.fn(),
          },
        },
        {
          provide: SupabaseService,
          useValue: { user, authReady: signal(true) },
        },
        {
          provide: SubmissionService,
          useValue: {
            checkSubmissionsByUser,
          },
        },
        { provide: InquiryService, useValue: { create: vi.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Courses);
  });

  it('does not show submissions while signed out', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).not.toContain('Moje prijave');
    expect(checkSubmissionsByUser).not.toHaveBeenCalled();
  });

  it('loads and displays submissions when the user is logged in', async () => {
    checkSubmissionsByUser.mockResolvedValue([submission]);

    fixture.detectChanges();
    await fixture.whenStable();
    user.set({ email: 'plesac@example.com' });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(checkSubmissionsByUser).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.textContent).toContain('Moje prijave');
    expect(fixture.nativeElement.textContent).toContain('Početni tečaj');
    expect(fixture.nativeElement.textContent).not.toContain('Ana Horvat');
    expect(fixture.nativeElement.textContent).not.toContain('plesac@example.com');
  });

  it('refreshes submissions after a course form reports a successful submission', async () => {
    user.set({ email: 'plesac@example.com' });
    fixture.detectChanges();
    await fixture.whenStable();

    const refresh = vi.spyOn(fixture.componentInstance, 'refreshSubmissions');
    const form = fixture.debugElement.query(By.directive(Form)).componentInstance as Form;
    form.submitted.emit({
      name: submission.name,
      surname: submission.surname,
      email: submission['e-mail'],
      phoneNumber: String(submission.phone),
      courseName: course.title,
      details: submission.note ?? '',
      consent: true,
    });

    expect(refresh).toHaveBeenCalledOnce();
  });
});
