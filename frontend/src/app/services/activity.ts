import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, switchMap } from 'rxjs';
import { Activity } from '../models/activity';
import { AuthService } from './auth';
import { API_URL } from '../api.config';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = `${API_URL}/activities`;

  // Include JWT token in API requests
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();

    return token
      ? new HttpHeaders({
          Authorization: `Bearer ${token}`
        })
      : new HttpHeaders();
  }

  // Retrieve all activities
  getActivities() {
    return this.http.get<ApiResponse<Activity[]>>(
      this.apiUrl,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => response.data)
    );
  }

  // Retrieve one activity
  getActivity(id: string) {
    return this.http.get<ApiResponse<Activity>>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => response.data)
    );
  }

  // Add activity
  addActivity(activity: Activity) {
    return this.http.post<ApiResponse<Activity>>(
      this.apiUrl,
      activity,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => response.data)
    );
  }

  // Update activity
  updateActivity(id: string, activity: Activity) {
    return this.http.put<ApiResponse<Activity>>(
      `${this.apiUrl}/${id}`,
      activity,
      { headers: this.getHeaders() }
    ).pipe(
      map(response => response.data)
    );
  }

  // Mark activity as completed
  completeActivity(id: string) {
    return this.getActivity(id).pipe(
      switchMap(activity =>
        this.updateActivity(id, {
          ...activity,
          status: 'Completed'
        })
      )
    );
  }

  // Delete activity
  deleteActivity(id: string) {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }
}