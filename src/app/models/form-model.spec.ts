import { FormModel } from './form-model';

describe('FormModel', () => {
  it('should describe a registration form', () => {
    const form: FormModel = {
      formId: 'beginner-form',
      courseName: 'Početni tečaj',
      detailsLabel: 'Napomene',
    };

    expect(form.formId).toBe('beginner-form');
  });
});
