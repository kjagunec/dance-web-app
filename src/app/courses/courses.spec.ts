import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CourseService } from '../services/course-service';
import { SupabaseService } from '../services/supabase-service';
import { Courses } from './courses';

describe('Courses', () => {
  let fixture: ComponentFixture<Courses>;
  const user = signal<{ email: string } | null>(null);
  const getSubmissionsByEmail = vi.fn();

  beforeEach(async () => {
    user.set(null);
    getSubmissionsByEmail.mockReset().mockResolvedValue([]);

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
              value: () => [],
            },
            coursesPrivate: {
              isLoading: () => false,
              error: () => undefined,
              hasValue: () => true,
              value: () => [],
            },
            reload: vi.fn(),
          },
        },
        {
          provide: SupabaseService,
          useValue: {
            user,
            authReady: signal(true),
            getSubmissionsByEmail,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Courses);
  });

  it('does not show submissions while signed out', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).not.toContain('Moje prijave');
    expect(getSubmissionsByEmail).not.toHaveBeenCalled();
  });

  it('loads and displays submissions for the signed-in user email', async () => {
    user.set({ email: 'plesac@example.com' });
    getSubmissionsByEmail.mockResolvedValue([
      {
        'e-mail': 'plesac@example.com',
        name: 'Ana',
        surname: 'Horvat',
        phone: '+385 91 234 5678',
        courseId: 3,
        note: 'Početni tečaj',
      },
    ]);

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(getSubmissionsByEmail).toHaveBeenCalledWith('plesac@example.com');
    expect(fixture.nativeElement.textContent).toContain('Moje prijave');
    expect(fixture.nativeElement.textContent).toContain('Ana Horvat');
    expect(fixture.nativeElement.textContent).toContain('Broj tečaja: 3');
  });
});
