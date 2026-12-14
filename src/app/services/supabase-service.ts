import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { Course, CourseListSchema, CourseSchema } from '../models/course';
import {Inquiry} from '../models/inquiry';
import {Submission} from '../models/submission';

@Service()
export class SupabaseService {
  private readonly client = createClient(
    environment.supabaseUrl,
    environment.supabasePublishableKey,
  );

  async getCourses(): Promise<Course[]> {
    const { data, error } = await this.client.from('Course').select('*').neq('id', 1);

    if (error) {
      throw error;
    }

    return CourseListSchema.parse(data);
  }

  async getCoursesPrivate(): Promise<Course[]> {
    const { data, error } = await this.client.from('Course').select('*').eq('id', 1);

    if (error) {
      throw error;
    }

    return CourseListSchema.parse(data);
  }

  async addInquiry(inquiry: Inquiry): Promise<void> {
    const { error } = await this.client.from('Inquiry').insert(inquiry);

    if (error) {
      throw error;
    }
  }

  async addSubmission(submission: Submission): Promise<void> {
    const { error } = await this.client.from('Submission').insert(submission);

    if (error) {
      throw error;
    }
  }
}
