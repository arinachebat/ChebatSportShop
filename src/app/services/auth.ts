import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  login: string;
  role: 'admin' | 'user';
}

@Service()
export class Auth {
  private router = inject(Router);
  private currentUser: User | null = null;

  constructor() {
    const saved = localStorage.getItem('sport_user');
    if (saved) this.currentUser = JSON.parse(saved);
  }

  login(login: string, password: string): boolean {
    if (login === 'admin' && password === 'admin') {
      this.setUser({ login: 'admin', role: 'admin' });
      return true;
    }
    if (login === 'user' && password === '1234') {
      this.setUser({ login: 'user', role: 'user' });
      return true;
    }
    return false;
  }

  private setUser(user: User) {
    this.currentUser = user;
    localStorage.setItem('sport_user', JSON.stringify(user));
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('sport_user');
    this.router.navigate(['/login']);
  }

  getUser(): User | null {
    return this.currentUser;
  }

  isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }
}
