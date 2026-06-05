// src/app/components/login-page/login-page.ts
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth'; // Ensure this path points to your auth.ts

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login-page.html'
})
export class LoginPageComponent {
  username = '';
  password = '';
  private http = inject(HttpClient);

  onLogin() {
    Auth.login(this.http, { username: this.username, password: this.password })
      .subscribe({
        next: (res: any) => console.log('Response:', res),
        error: (err: any) => console.error('Error:', err)
      });
  }
}