import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private router: Router) {}

  login(email: string, password: string): Observable<boolean> {
    // TODO: Replace with actual API call
    // For now, simulate login
    if (email === 'dreamlanka@gmail.com' && password === 'admin123') {
      localStorage.setItem('auth_token', 'dummy_token');
      localStorage.setItem('user_email', email);
      return of(true);
    }
    return of(false);
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_email');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  getCurrentUser(): string {
    return localStorage.getItem('user_email') || '';
  }
}
