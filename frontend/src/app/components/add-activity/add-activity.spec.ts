import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AddActivity } from './add-activity';

describe('AddActivity', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddActivity],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(AddActivity);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should default to Pending status', () => {
    const fixture = TestBed.createComponent(AddActivity);

    expect(fixture.componentInstance.activity.status)
      .toBe('Pending');
  });
});