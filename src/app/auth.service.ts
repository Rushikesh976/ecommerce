// auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInStatus = false;

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    // Dummy login logic
    if (username === 'Rushi' && password === 'Rushi@1234') {
      this.isLoggedInStatus = true;
      return true;
    }
    return false;
  }

  logout(): void {
    this.isLoggedInStatus = false;
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.isLoggedInStatus;
  }
  
}
