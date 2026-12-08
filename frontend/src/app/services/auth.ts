import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { API_URL } from '../api.config';

interface LoginResponse {
  success: boolean;
  token: string;
  displayName: string;
}

interface RegisterResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private apiUrl = `${API_URL}/auth`;

  isLoggedIn = signal(this.hasValidToken());

  displayName = signal(
    sessionStorage.getItem('displayName') || ''
  );

  login(username: string, password: string) {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      { username, password }
    ).pipe(
      tap(response => {
        sessionStorage.setItem('token', response.token);
        sessionStorage.setItem('displayName', response.displayName);

        this.displayName.set(response.displayName);
        this.isLoggedIn.set(true);
      })
    );
  }

  register(
    username: string,
    email: string,
    displayName: string,
    password: string
  ) {
    return this.http.post<RegisterResponse>(
      `${this.apiUrl}/register`,
      { username, email, displayName, password }
    );
  }

  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('displayName');

    this.isLoggedIn.set(false);
    this.displayName.set('');
  }

  hasValidToken(): boolean {
    const token = sessionStorage.getItem('token');

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(
        atob(token.split('.')[1]
          .replace(/-/g, '+')
          .replace(/_/g, '/'))
      );

      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  getToken(): string | null {
    return this.hasValidToken()
      ? sessionStorage.getItem('token')
      : null;
  }
}