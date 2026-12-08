import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, convertToParamMap } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';
import { EditActivity } from './edit-activity';

describe('EditActivity', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditActivity],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '123' })
            }
          }
        }
      ]
    }).compileComponents();
  });

  it('should create and retrieve an activity', () => {
    const fixture = TestBed.createComponent(EditActivity);
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);

    const request = http.expectOne(
      'http://localhost:4000/api/activities/123'
    );

    expect(request.request.method).toBe('GET');

    request.flush({
      _id: '123',
      name: 'Assignment',
      course: 'INFR3120',
      dueDate: '2026-12-07',
      comment: '',
      status: 'Pending'
    });

    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.componentInstance.activity.name)
      .toBe('Assignment');

    http.verify();
  });
});