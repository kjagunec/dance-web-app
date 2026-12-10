import { inject, resource, Service } from '@angular/core';
import { Course } from '../models/course';
import { SupabaseService } from './supabase-service';

@Service()
export class CourseService {
  private readonly supabase = inject(SupabaseService);

  readonly courses = resource<Course[], void>({
    loader: () => this.supabase.getCourses(),
    defaultValue: [],
  });

  readonly coursesPrivate = resource<Course[], void>({
    loader: () => this.supabase.getCoursesPrivate(),
    defaultValue: [],
  });

  reload(): void {
    this.courses.reload();
  }

  reloadPrivate(): void {
    this.coursesPrivate.reload();
  }
}
