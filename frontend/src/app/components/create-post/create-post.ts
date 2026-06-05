import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
// Fix the import path here to match your filename exactly
import { TokenStorageService } from '../../services/token-storage'; 

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-post.html',
  styleUrls: ['./create-post.css']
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
    this.http.post("http://localhost:5111/api/post", this.form, { headers })
      .subscribe(() => {
        this.router.navigate(['/']);
      });
  }
}