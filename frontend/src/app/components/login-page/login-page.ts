import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../services/token-storage.service';

@Component({ selector: 'app-login-page', templateUrl: './login-page.component.html' })
export class LoginPageComponent {
  form: any = { username: '', password: '' };

  constructor(private http: HttpClient, private router: Router, private tokenService: TokenStorageService) {}

  onSubmit() {
    this.http.post<any>("https://localhost:7161/api/login", this.form)
      .subscribe(data => {
        this.tokenService.saveToken(data.token);
        this.router.navigate(['/']);
      });
  }
}