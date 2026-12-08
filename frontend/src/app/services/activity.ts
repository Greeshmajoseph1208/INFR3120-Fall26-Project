import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs';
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

  // Include JWT authentication token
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
    return this.http
      .get<ApiResponse<Activity[]>>(this.apiUrl)
      .pipe(map(res => res.data));
  }

  // Retrieve one activity
  getActivity(id: string) {
    return this.http
      .get<ApiResponse<Activity>>(`${this.apiUrl}/${id}`)
      .pipe(map(res => res.data));
  }

  // Add activity
  addActivity(activity: Activity) {
    return this.http.post<ApiResponse<Activity>>(
      this.apiUrl,
      activity,
      { headers: this.getHeaders() }
    ).pipe(map(res => res.data));
  }

  // Update activity
  updateActivity(id: string, activity: Activity) {
    return this.http.put<ApiResponse<Activity>>(
      `${this.apiUrl}/${id}`,
      activity,
      { headers: this.getHeaders() }
    ).pipe(map(res => res.data));
  }

  // Mark activity as completed
  completeActivity(id: string) {
    return this.http.patch<ApiResponse<Activity>>(
      `${this.apiUrl}/${id}/complete`,
      {},
      { headers: this.getHeaders() }
    ).pipe(map(res => res.data));
  }

  // Delete activity
  deleteActivity(id: string) {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }
}