import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-posts',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px;">
      <h1>API Status</h1>
      <div *ngIf="apiMessage">
        <p style="color: green; font-weight: bold;">{{ apiMessage }}</p>
      </div>
    </div>
  `
})
export class ListPostsComponent implements OnInit {
  apiMessage: string = '';
  private http = inject(HttpClient);

  ngOnInit() {
    // Calling the backend endpoint
    this.http.get<any>('http://localhost:5125/api/posts')
      .subscribe({
        next: (data) => {
          this.apiMessage = data.message;
        },
        error: (err) => {
          console.error('Fetch error:', err);
          this.apiMessage = 'Failed to connect to backend.';
        }
      });
  }
}