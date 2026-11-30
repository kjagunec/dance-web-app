import { Component, inject } from '@angular/core';
import { Form } from '../form/form';
import { FormModel } from '../models/form-model';
import { CourseService } from '../services/course-service';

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

  readonly beginnerCourse: FormModel = {
    courseName: 'Početni tečaj ponedjeljkom',
    formId: 'beginner-form',
    detailsLabel: 'Napomene',
  };
  readonly advancedCourse: FormModel = {
    courseName: 'Napredni tečaj srijedom',
    formId: 'advanced-form',
    detailsLabel: 'Napomene',
  };
  readonly privateLesson: FormModel = {
    courseName: 'Privatni tečaj',
    formId: 'private-form',
    detailsLabel: 'Napomene',
  };
}
