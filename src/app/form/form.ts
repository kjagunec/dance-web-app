import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { FormField, email, form, required, submit } from '@angular/forms/signals';
import { Course } from '../models/course';
import { FormSubmission } from '../models/form-submission';
import { Inquiry, InquirySchema } from '../models/inquiry';
import { Submission, SubmissionSchema } from '../models/submission';
import { InquiryService } from '../services/inquiry-service';
import { SubmissionService } from '../services/submission-service';

@Component({
  selector: 'app-form',
  imports: [FormField],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  private readonly submissionService = inject(SubmissionService);
  private readonly inquiryService = inject(InquiryService);

  readonly course = input<Course>();
  readonly inquiry = input(false);
  readonly formId = input.required<string>();
  readonly detailsLabel = input('Napomene');
  readonly collapsible = input(false);
  readonly submitted = output<FormSubmission>();
  readonly submissionStatus = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  readonly formTitle = computed(() => {
    const courseName = this.course()?.title;
    return courseName
      ? `Prijava za ${courseName.toLowerCase()}`
      : 'Javite nam se!';
  });
  readonly model = linkedSignal(() => ({
    name: '',
    surname: '',
    email: '',
    phoneNumber: '',
    courseName: this.course()?.title ?? '',
    details: '',
    consent: false,
  }));
  readonly registrationForm = form(this.model, (fields) => {
    required(fields.name, { message: 'Unesite ime.' });
    required(fields.surname, { message: 'Unesite prezime.' });
    required(fields.email, { message: 'Unesite adresu e-pošte.' });
    email(fields.email, { message: 'Unesite valjanu adresu e-pošte.' });
    required(fields.phoneNumber, { message: 'Unesite broj telefona.' });
    required(fields.consent, { message: 'Potvrdite suglasnost za obradu osobnih podataka.' });
  });

  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    await submit(this.registrationForm, {
      action: async (fields) => {
        const values = fields().value();
        const course = this.course();

        if (this.inquiry()) {
          const result = InquirySchema.safeParse({
            'e-mail': values.email,
            name: values.name,
            surname: values.surname,
            phone: values.phoneNumber,
            text: values.details,
          });

          if (!result.success) {
            console.error('Invalid inquiry data.', result.error);
            this.submissionStatus.set('error');
            return;
          }

          this.submissionStatus.set('submitting');
          try {
            await this.inquiryService.create(result.data);
            this.submissionStatus.set('success');
            this.submitted.emit(values);
          } catch (error) {
            console.error('Unable to submit inquiry.', error);
            this.submissionStatus.set('error');
          }
          return;
        }

        if (!course) {
          this.submitted.emit(values);
          return;
        }

        const result = SubmissionSchema.safeParse({
          'e-mail': values.email,
          name: values.name,
          surname: values.surname,
          phone: values.phoneNumber,
          courseId: course.id,
          note: values.details,
        });

        if (!result.success) {
          console.error('Invalid course submission data.', result.error);
          this.submissionStatus.set('error');
          return;
        }

        this.submissionStatus.set('submitting');
        try {
          await this.submissionService.create(result.data);
          this.submissionStatus.set('success');
          this.submitted.emit(values);
        } catch (error) {
          console.error('Unable to submit course registration.', error);
          this.submissionStatus.set('error');
        }
      },
      onInvalid: (fields) => {
        fields().markAsTouched();
        if (fields.name().invalid()) {
          fields.name().focusBoundControl();
        } else if (fields.surname().invalid()) {
          fields.surname().focusBoundControl();
        } else if (fields.email().invalid()) {
          fields.email().focusBoundControl();
        } else if (fields.phoneNumber().invalid()) {
          fields.phoneNumber().focusBoundControl();
        } else if (fields.consent().invalid()) {
          fields.consent().focusBoundControl();
        }
      },
    });
  }
}
