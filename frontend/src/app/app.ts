import { Routes } from '@angular/router';
import { CreatePostComponent } from './components/create-post/create-post.component'; // Import it here

export const routes: Routes = [
  // ... your other routes
  { path: 'create-post', component: CreatePostComponent }
];