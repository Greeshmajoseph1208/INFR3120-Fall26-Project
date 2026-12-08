import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { ActivatedRoute, provideRouter } from '@angular/router';
import { EditActivity } from './edit-activity';
import { API_URL } from '../../api.config';

describe('EditActivity', () => {

  let fixture: ComponentFixture<EditActivity>;
  let http: HttpTestingController;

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
              paramMap: {
                get: () => '123'
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditActivity);
    http = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    http.verify();
  });

  it('should create and retrieve an activity', () => {

    fixture.detectChanges();

    const req = http.expectOne(
      `${API_URL}/activities/123`
    );

    expect(req.request.method).toBe('GET');

    req.flush({
      success: true,
      data: {
        _id: '123',
        name: 'Assignment',
        course: 'INFR3120',
        dueDate: '2026-12-07T00:00:00.000Z',
        comment: 'Test activity',
        status: 'Pending'
      }
    });

    expect(fixture.componentInstance).toBeTruthy();

    expect(fixture.componentInstance.activity.name)
      .toBe('Assignment');

  });

});