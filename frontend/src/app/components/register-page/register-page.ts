import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register-page.html'
})
export class RegisterPageComponent {
  username = '';
  password = '';
  private http = inject(HttpClient);

  onRegister() {
    this.http.post('http://localhost:5125/api/posts/register', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (res) => alert('Registration Successful!'),
      error: (err) => console.error(err)
    });
  }
}