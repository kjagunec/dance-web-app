import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { FormField, email, form, required, submit } from '@angular/forms/signals';
import { Course } from '../models/course';
import { FormSubmission } from '../models/form-submission';

@Component({
  selector: 'app-form',
  imports: [FormField],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  readonly course = input<Course>();
  readonly formId = input.required<string>();
  readonly detailsLabel = input('Napomene');
  readonly collapsible = input(false);
  readonly submitted = output<FormSubmission>();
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
        this.submitted.emit(fields().value());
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
