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
    fixture.componentRef.setInput('formId', 'test-form');
    fixture.componentRef.setInput('courseName', 'Test course');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep the contact form visible by default', () => {
    fixture.componentRef.setInput('formId', 'contact-form');
    fixture.componentRef.setInput('detailsLabel', 'Upit');
    fixture.componentRef.setInput('courseName', undefined);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form').classList.contains('collapse')).toBe(false);
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Javite nam se!');
  });

  it('should collapse course forms when requested by the parent', () => {
    const courseFixture = TestBed.createComponent(Form);
    courseFixture.componentRef.setInput('formId', 'course-form');
    courseFixture.componentRef.setInput('courseName', 'Početni tečaj');
    courseFixture.componentRef.setInput('collapsible', true);
    courseFixture.detectChanges();

    expect(courseFixture.nativeElement.querySelector('form').classList.contains('collapse')).toBe(true);
    expect(courseFixture.nativeElement.querySelector('h4')?.textContent).toContain('Prijava za početni tečaj');
  });

  it('should use the selected API course in its heading and model', () => {
    const courseFixture = TestBed.createComponent(Form);
    courseFixture.componentRef.setInput('formId', 'api-course-form');
    courseFixture.componentRef.setInput('course', {
      id: 42,
      title: 'Salsa početni tečaj',
      description: 'Početni tečaj salse.',
      time: '20:00',
      day: 'Ponedjeljak',
      location: 'Ilica 168',
      price: 45,
    });
    courseFixture.detectChanges();

    expect(courseFixture.nativeElement.querySelector('h4')?.textContent).toContain(
      'Prijava za salsa početni tečaj',
    );
    expect(courseFixture.componentInstance.model().courseName).toBe('Salsa početni tečaj');
  });

  it('should use unique field ids for each form instance', () => {
    const first = TestBed.createComponent(Form);
    first.componentRef.setInput('formId', 'first-form');
    first.componentRef.setInput('courseName', 'First course');
    const second = TestBed.createComponent(Form);
    second.componentRef.setInput('formId', 'second-form');
    second.componentRef.setInput('courseName', 'Second course');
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
