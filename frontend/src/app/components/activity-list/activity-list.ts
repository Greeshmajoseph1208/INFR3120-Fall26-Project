import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Activity } from '../../models/activity';
import { ActivityService } from '../../services/activity';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-activity-list',
  imports: [RouterLink],
  templateUrl: './activity-list.html',
  styleUrl: './activity-list.css'
})
export class ActivityList implements OnInit {

  private activityService = inject(ActivityService);
  private authService = inject(AuthService);

  activities = signal<Activity[]>([]);
  error = signal('');

  // Check whether the user is authenticated
  get isLoggedIn(): boolean {
    return this.authService.hasValidToken();
  }

  ngOnInit(): void {
    this.loadActivities();
  }

  // Retrieve activities
  loadActivities(): void {
    this.activityService.getActivities().subscribe({
      next: (data) => {
        this.activities.set(data);
        this.error.set('');
      },
      error: () => {
        this.error.set('Unable to load activities.');
      }
    });
  }

  // Mark activity as completed
  completeActivity(id: string): void {
    this.activityService.completeActivity(id).subscribe({
      next: () => this.loadActivities(),
      error: () => {
        this.error.set('Unable to complete activity.');
      }
    });
  }

  // Delete selected activity
  deleteActivity(id: string): void {
    if (confirm('Delete this activity?')) {
      this.activityService.deleteActivity(id).subscribe({
        next: () => this.loadActivities(),
        error: () => {
          this.error.set('Unable to delete activity.');
        }
      });
    }
  }
}