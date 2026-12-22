import { Component, inject, resource } from '@angular/core';
import { Form } from '../form/form';
import { CourseService } from '../services/course-service';
import { SupabaseService } from '../services/supabase-service';
import { Submission } from '../models/submission';

@Component({
  selector: 'app-courses',
  imports: [
    Form
  ],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  readonly courseService = inject(CourseService);
  readonly supabaseService = inject(SupabaseService);
  readonly submissions = resource<Submission[], string | undefined>({
    loader: () => this.supabaseService.getSubmissionsByEmail(),
    defaultValue: [],
  });
}
