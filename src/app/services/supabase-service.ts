import { Service, signal } from '@angular/core';
import {createClient, User} from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { Course, CourseListSchema, CourseSchema } from '../models/course';
import {Inquiry} from '../models/inquiry';
import { Submission, SubmissionListSchema } from '../models/submission';

@Service()
export class SupabaseService {
  private readonly client = createClient(
    environment.supabaseUrl,
    environment.supabasePublishableKey,
  );

  readonly user = signal<User | null>(null);
  readonly authReady = signal(false);
  readonly initializationError = signal('');

  constructor() {
    try {
      this.client.auth.onAuthStateChange((_event, session) => {
        this.user.set(session?.user ?? null);
        this.authReady.set(true);
      });
    } catch (error) {
      console.error('Unable to initialize Supabase auth.', error);
      this.initializationError.set('Prijava trenutačno nije dostupna.');
      this.authReady.set(true);
    }
  }

  async signIn(email: string, password: string): Promise<void> {
    const { error } = await this.client.auth.signInWithPassword({ email, password });

    if (error) {
      throw error;
    }
  }

  async signOut(): Promise<void> {
    const { error } = await this.client.auth.signOut();

    if (error) {
      throw error;
    }
  }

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

  async getSubmissionsByEmail(): Promise<Submission[]> {
    const { data: { session } } = await this.client.auth.getSession();

    const { data, error } = await this.client
      .from('Submission')
      .select('*')
      .eq('e-mail', session?.user.email);

    if (error) {
      throw error;
    }

    return SubmissionListSchema.parse(data);
  }
}
