import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Activity } from '../models/activity';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:4000/api/activities';
  private options = { withCredentials: true };

  // Retrieve all activities
  getActivities() {
    return this.http.get<Activity[]>(this.apiUrl, this.options);
  }

  // Retrieve a selected activity
  getActivity(id: string) {
    return this.http.get<Activity>(
      `${this.apiUrl}/${id}`, this.options
    );
  }

  // Create an activity
  addActivity(activity: Activity) {
    return this.http.post<Activity>(
      this.apiUrl, activity, this.options
    );
  }

  // Update an activity
  updateActivity(id: string, activity: Activity) {
    return this.http.put<Activity>(
      `${this.apiUrl}/${id}`, activity, this.options
    );
  }

  // Mark an activity as completed
  completeActivity(id: string) {
    return this.http.patch(
      `${this.apiUrl}/${id}/complete`,
      { status: 'Completed' },
      this.options
    );
  }

  // Delete an activity
  deleteActivity(id: string) {
    return this.http.delete(
      `${this.apiUrl}/${id}`, this.options
    );
  }
}