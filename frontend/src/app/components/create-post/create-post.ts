import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../services/token-storage.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-post.component.html'
})
export class CreatePostComponent {
  form: any = { title: '', body: '' };

  constructor(
    private http: HttpClient, 
    private router: Router, 
    private tokenService: TokenStorageService
  ) {}

  onSubmit() {
    const token = this.tokenService.getToken();
    const headers = new HttpHeaders({ 'Authorization': 'Bearer ' + token });

    this.http.post("https://localhost:7161/api/post", this.form, { headers })
      .subscribe(() => {
        this.router.navigate(['/']);
      });
  }
}