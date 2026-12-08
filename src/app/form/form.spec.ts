import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';

import { Form } from './form';

describe('Form', () => {
  let component: Form;
  let fixture: ComponentFixture<Form>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Form],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Form);
    fixture.componentRef.setInput('formId', 'test-form');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep the contact form visible by default', () => {
    fixture.componentRef.setInput('formId', 'contact-form');
    fixture.componentRef.setInput('detailsLabel', 'Upit');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form').classList.contains('collapse')).toBe(false);
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Javite nam se!');
  });

  it('should collapse course forms when requested by the parent', () => {
    const courseFixture = TestBed.createComponent(Form);
    courseFixture.componentRef.setInput('formId', 'course-form');
    courseFixture.componentRef.setInput('course', {
      id: 1,
      title: 'Početni tečaj',
      description: 'Opis',
      time: '20:00',
      day: 'Ponedjeljak',
      location: 'Ilica 168',
      price: 45,
    });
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
    first.componentRef.setInput('course', {
      id: 1,
      title: 'First course',
      description: '',
      time: '',
      day: '',
      location: '',
      price: 0,
    });
    const second = TestBed.createComponent(Form);
    second.componentRef.setInput('formId', 'second-form');
    second.componentRef.setInput('course', {
      id: 2,
      title: 'Second course',
      description: '',
      time: '',
      day: '',
      location: '',
      price: 0,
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
      courseName: '',
      details: 'Molim više informacija.',
      consent: true,
    });

    await component.onSubmit(new SubmitEvent('submit'));

    expect(emit).toHaveBeenCalledWith({
      name: 'Ana',
      surname: 'Horvat',
      email: 'ana@example.com',
      phoneNumber: '+385911234567',
      courseName: '',
      details: 'Molim više informacija.',
      consent: true,
    });
  });

  it('posts a course registration using the selected course id', async () => {
    const courseFixture = TestBed.createComponent(Form);
    courseFixture.componentRef.setInput('formId', 'course-form');
    courseFixture.componentRef.setInput('course', {
      id: 42,
      title: 'Salsa',
      description: 'Početni tečaj.',
      time: '20:00',
      day: 'Ponedjeljak',
      location: 'Ilica 168',
      price: 45,
    });
    courseFixture.detectChanges();
    courseFixture.componentInstance.model.set({
      name: 'Ana',
      surname: 'Horvat',
      email: 'ana@example.com',
      phoneNumber: '+385 91 123 4567',
      courseName: 'Salsa',
      details: 'Napomena',
      consent: true,
    });

    const submitted = courseFixture.componentInstance.onSubmit(new SubmitEvent('submit'));
    await TestBed.tick();
    const request = TestBed.inject(HttpTestingController).expectOne(
      `${environment.API_URL.replace(/\/$/, '')}/api/submissions`,
    );

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      'e-mail': 'ana@example.com',
      name: 'Ana',
      surname: 'Horvat',
      phone: '+385 91 123 4567',
      courseId: 42,
      note: 'Napomena',
    });
    request.flush(null);
    await submitted;

    expect(courseFixture.componentInstance.submissionStatus()).toBe('success');
  });

  it('posts contact form values as an inquiry', async () => {
    fixture.componentRef.setInput('inquiry', true);
    fixture.componentInstance.model.set({
      name: 'Ana',
      surname: 'Horvat',
      email: 'ana@example.com',
      phoneNumber: '+385 91 123 4567',
      courseName: '',
      details: 'Molim više informacija.',
      consent: true,
    });

    const submitted = fixture.componentInstance.onSubmit(new SubmitEvent('submit'));
    await TestBed.tick();
    const request = TestBed.inject(HttpTestingController).expectOne(
      `${environment.API_URL.replace(/\/$/, '')}/api/inquiries`,
    );

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      'e-mail': 'ana@example.com',
      name: 'Ana',
      surname: 'Horvat',
      phone: '+385 91 123 4567',
      text: 'Molim više informacija.',
    });
    request.flush(null);
    await submitted;

    expect(fixture.componentInstance.submissionStatus()).toBe('success');
  });
});
