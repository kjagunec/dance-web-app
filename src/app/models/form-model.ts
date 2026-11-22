export interface FormModel {
  readonly courseName?: string;
  readonly detailsLabel: string;
  readonly formId: string;
  readonly title?: string;
}

export interface FormSubmission {
  readonly consent: boolean;
  readonly courseName: string;
  readonly details: string;
  readonly email: string;
  readonly name: string;
  readonly phoneNumber: string;
  readonly surname: string;
}
