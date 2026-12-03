import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { Course, CourseListSchema, CourseSchema } from '../models/course';
import { environment } from '../../environments/environment';

@Service()
export class CourseService {
  readonly courses = httpResource<Course[]>(
    () => `${environment.API_URL.replace(/\/$/, '')}/api/courses`,
    {
      defaultValue: [],
      parse: (value: unknown): Course[] => CourseListSchema.parse(value),
    },
  );

  readonly coursesPrivate = httpResource<Course>(
    () => `${environment.API_URL.replace(/\/$/, '')}/api/courses/private`,
    {
      parse: (value: unknown): Course => CourseSchema.parse(value),
    },
  );

  reload(): void {
    this.courses.reload();
  }
}
