import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Activity } from '../models/activity';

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
  private apiUrl = 'http://localhost:4000/api/activities';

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
    return this.http
      .post<ApiResponse<Activity>>(this.apiUrl, activity)
      .pipe(map(res => res.data));
  }

  // Update activity
  updateActivity(id: string, activity: Activity) {
    return this.http
      .put<ApiResponse<Activity>>(`${this.apiUrl}/${id}`, activity)
      .pipe(map(res => res.data));
  }

  // Mark activity as completed
  completeActivity(id: string) {
    return this.http
      .patch<ApiResponse<Activity>>(`${this.apiUrl}/${id}/complete`, {})
      .pipe(map(res => res.data));
  }

  // Delete activity
  deleteActivity(id: string) {
    return this.http.delete<{ success: boolean; message: string }>(
      `${this.apiUrl}/${id}`
    );
  }
}