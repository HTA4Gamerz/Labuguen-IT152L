import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  saveToken(token: string): void {
    window.localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    return window.localStorage.getItem('auth_token');
  }

  signOut(): void {
    window.localStorage.clear();
  }
}