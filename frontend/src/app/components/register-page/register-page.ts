import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({ selector: 'app-register-page', templateUrl: './register-page.component.html' })
export class RegisterPageComponent {
  form: any = { username: '', password: '', firstName: '', lastName: '' };

  constructor(private http: HttpClient, private router: Router) { }

  onSubmit() {
    this.http.post("https://localhost:7161/api/register", this.form)
      .subscribe(() => this.router.navigate(['/login']));
  }
}