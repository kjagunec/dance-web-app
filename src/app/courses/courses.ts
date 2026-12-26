import {Component, computed, effect, inject, OnInit, signal} from '@angular/core';
import { Form } from '../form/form';
import { CourseService } from '../services/course-service';
import { SupabaseService } from '../services/supabase-service';
import { Submission } from '../models/submission';
import { SubmissionService } from '../services/submission-service';

@Component({
  selector: 'app-courses',
  imports: [
    Form
  ],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnInit {

  readonly courseService = inject(CourseService);
  readonly supabaseService = inject(SupabaseService);
  readonly submissionService = inject(SubmissionService);
  readonly submissions = signal<Submission[]>([]);
  readonly submittedCourseNames = computed(() => {
    const courses = [
      ...this.courseService.courses.value(),
      ...this.courseService.coursesPrivate.value(),
    ];

    return this.submissions().map((submission) =>
      courses.find((course) => String(course.id) === String(submission.courseId))?.title
      ?? 'Naziv tečaja nije dostupan',
    );
  });
  readonly submissionsLoading = signal(false);
  readonly submissionsError = signal(false);

  ngOnInit(): void {
    this.refreshSubmissions().then(() => console.log("Submissions loaded"));
  }

  private readonly submissionRefreshEffect = effect(() => {
    if (this.supabaseService.user()) {
      void this.refreshSubmissions();
    }
  });

  async refreshSubmissions(): Promise<void> {
    if (!this.supabaseService.user()) {
      return;
    }

    this.submissionsLoading.set(true);
    this.submissionsError.set(false);
    try {
      this.submissions.set(await this.submissionService.checkSubmissionsByUser());
    } catch (error) {
      console.error('Unable to load user submissions.', error);
      this.submissionsError.set(true);
    } finally {
      this.submissionsLoading.set(false);
    }
  }
}
