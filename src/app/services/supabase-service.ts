import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { Course, CourseListSchema, CourseSchema } from '../models/course';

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
}
