import { Injectable, signal } from '@angular/core';

const AUTH_KEY = 'task2-crm-authenticated';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticatedState = signal(this.isBrowser() && localStorage.getItem(AUTH_KEY) === 'true');

  readonly authenticated = this.authenticatedState.asReadonly();

  login(username: string, password: string): boolean {
    const isValid = username.trim() === 'admin' && password === 'admin123';

    if (isValid) {
      if (this.isBrowser()) {
        localStorage.setItem(AUTH_KEY, 'true');
      }

      this.authenticatedState.set(true);
    }

    return isValid;
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(AUTH_KEY);
    }

    this.authenticatedState.set(false);
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}
