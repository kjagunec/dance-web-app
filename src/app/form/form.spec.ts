import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Form } from './form';

describe('Form', () => {
  let component: Form;
  let fixture: ComponentFixture<Form>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Form]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Form);
    fixture.componentRef.setInput('form', {
      formId: 'test-form',
      courseName: 'Test course',
      detailsLabel: 'Napomene',
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep the contact form visible by default', () => {
    fixture.componentRef.setInput('form', {
      formId: 'contact-form',
      detailsLabel: 'Upit',
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form').classList.contains('collapse')).toBe(false);
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Javite nam se!');
  });

  it('should collapse course forms when requested by the parent', () => {
    const courseFixture = TestBed.createComponent(Form);
    courseFixture.componentRef.setInput('form', {
      formId: 'course-form',
      courseName: 'Početni tečaj',
      detailsLabel: 'Napomene',
    });
    courseFixture.componentRef.setInput('collapsible', true);
    courseFixture.detectChanges();

    expect(courseFixture.nativeElement.querySelector('form').classList.contains('collapse')).toBe(true);
    expect(courseFixture.nativeElement.querySelector('h4')?.textContent).toContain('Prijava za početni tečaj');
  });

  it('should use unique field ids for each form instance', () => {
    const first = TestBed.createComponent(Form);
    first.componentRef.setInput('form', {
      formId: 'first-form',
      courseName: 'First course',
      detailsLabel: 'Napomene',
    });
    const second = TestBed.createComponent(Form);
    second.componentRef.setInput('form', {
      formId: 'second-form',
      courseName: 'Second course',
      detailsLabel: 'Napomene',
    });
    first.detectChanges();
    second.detectChanges();

    expect(first.nativeElement.querySelector('#first-form-name')).toBeTruthy();
    expect(second.nativeElement.querySelector('#second-form-name')).toBeTruthy();
  });

  it('should emit validated form data', async () => {
    const emit = vi.spyOn(component.submitted, 'emit');
    component.model.set({
      name: 'Ana',
      surname: 'Horvat',
      email: 'ana@example.com',
      phoneNumber: '+385911234567',
      courseName: 'Test course',
      details: 'Molim više informacija.',
      consent: true,
    });

    await component.onSubmit(new SubmitEvent('submit'));

    expect(emit).toHaveBeenCalledWith({
      name: 'Ana',
      surname: 'Horvat',
      email: 'ana@example.com',
      phoneNumber: '+385911234567',
      courseName: 'Test course',
      details: 'Molim više informacija.',
      consent: true,
    });
  });
});
