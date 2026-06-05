import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  saveToken(token: string) { window.sessionStorage.setItem('auth-token', token); }
  getToken() { return window.sessionStorage.getItem('auth-token'); }
  signOut() { window.sessionStorage.clear(); }
}