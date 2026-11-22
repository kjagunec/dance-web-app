import { Component } from '@angular/core';
import { Form } from '../form/form';
import { FormModel } from '../models/form-model';

@Component({
  selector: 'app-contact',
  imports: [Form],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly contactForm: FormModel = {
    formId: 'contact-form',
    title: 'Javite nam se!',
    detailsLabel: 'Upit',
  };
}
