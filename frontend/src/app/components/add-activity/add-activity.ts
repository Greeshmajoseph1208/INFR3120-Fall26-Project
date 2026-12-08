import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Activity } from '../../models/activity';
import { ActivityService } from '../../services/activity';

@Component({
  selector: 'app-add-activity',
  imports: [FormsModule, RouterLink],
  templateUrl: './add-activity.html',
  styleUrl: './add-activity.css'
})
export class AddActivity {

  private activityService = inject(ActivityService);
  private router = inject(Router);

  error = signal('');

  activity: Activity = {
    name: '',
    course: '',
    dueDate: '',
    comment: '',
    status: 'Pending'
  };

  // Save activity
  saveActivity(): void {
    this.activityService.addActivity(this.activity).subscribe({
      next: () => this.router.navigate(['/activities']),
      error: () => {
        this.error.set('Unable to add activity.');
      }
    });
  }

  // Reset form
  resetForm(): void {
    this.activity = {
      name: '',
      course: '',
      dueDate: '',
      comment: '',
      status: 'Pending'
    };

    this.error.set('');
  }
}