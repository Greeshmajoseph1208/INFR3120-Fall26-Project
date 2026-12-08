import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  email = '';
  displayName = '';
  password = '';
  confirmPassword = '';

  errorMessage = signal('');

  onSubmit(): void {
    this.errorMessage.set('');

    if (this.password !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }

    this.authService.register(
      this.username,
      this.email,
      this.displayName,
      this.password
    ).subscribe({

      next: () => {
        this.router.navigate(['/login']);
      },

      error: (error) => {
        this.errorMessage.set(
          error.error?.message ||
          'Registration failed. Please try again.'
        );
      }

    });
  }
}