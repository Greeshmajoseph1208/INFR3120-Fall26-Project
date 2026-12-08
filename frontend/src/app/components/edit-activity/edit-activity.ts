import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Activity } from '../../models/activity';
import { ActivityService } from '../../services/activity';

@Component({
  selector: 'app-edit-activity',
  imports: [FormsModule, RouterLink],
  templateUrl: './edit-activity.html',
  styleUrl: './edit-activity.css'
})
export class EditActivity implements OnInit {

  private activityService = inject(ActivityService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id = '';
  error = signal('');
  loaded = signal(false);

  activity: Activity = {
    name: '',
    course: '',
    dueDate: '',
    comment: '',
    status: 'Pending'
  };

  // Retrieve selected activity
  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.activityService.getActivity(this.id).subscribe({
      next: (data) => {
        this.activity = {
          ...data,
          dueDate: data.dueDate
            ? data.dueDate.slice(0, 10)
            : ''
        };

        this.loaded.set(true);
      },
      error: () => {
        this.error.set('Unable to retrieve activity.');
      }
    });
  }

  // Update selected activity
  updateActivity(): void {
    this.activityService.updateActivity(
      this.id, this.activity
    ).subscribe({
      next: () => this.router.navigate(['/activities']),
      error: () => {
        this.error.set('Unable to update activity.');
      }
    });
  }
}