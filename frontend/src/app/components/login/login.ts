import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  errorMessage = signal('');

  onSubmit(): void {
    this.errorMessage.set('');

    this.authService.login(
      this.username,
      this.password
    ).subscribe({

      next: () => {
        this.router.navigate(['/activities']);
      },

      error: (error) => {
        this.errorMessage.set(
          error.error?.message ||
          'Login failed. Please try again.'
        );
      }

    });
  }
}