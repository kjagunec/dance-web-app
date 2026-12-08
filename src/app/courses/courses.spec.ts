import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';

import { Courses } from './courses';

describe('Courses', () => {
  let component: Courses;
  let fixture: ComponentFixture<Courses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Courses],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Courses);
    component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne(`${environment.API_URL.replace(/\/$/, '')}/api/courses`)
      .flush([]);
    TestBed.inject(HttpTestingController)
      .expectOne(`${environment.API_URL.replace(/\/$/, '')}/api/courses/private`)
      .flush({
        id: 999,
        title: 'Private lessons',
        description: '',
        time: '',
        day: '',
        location: '',
        price: 45,
      });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
