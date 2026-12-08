import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { ActivityService } from './activity';
import { API_URL } from '../api.config';

describe('ActivityService', () => {

  let service: ActivityService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(ActivityService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve activities', () => {

    service.getActivities().subscribe(data => {
      expect(data).toEqual([]);
    });

    const req = http.expectOne(`${API_URL}/activities`);

    expect(req.request.method).toBe('GET');

    req.flush({
      success: true,
      data: []
    });

  });

});