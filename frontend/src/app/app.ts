import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TokenStorageService } from './services/token-storage';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html'
})
export class AppComponent {
  constructor(private tokenService: TokenStorageService) {}

  isLoggedIn(): boolean {
    return !!this.tokenService.getToken();
  }

  logout(): void {
    this.tokenService.signOut();
    window.location.reload();
  }
}