import { Component, inject } from '@angular/core';
import { Form } from '../form/form';
import { CourseService } from '../services/course-service';
import {FormGroup} from '@angular/forms';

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
}
