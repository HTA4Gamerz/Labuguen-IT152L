import { Routes } from '@angular/router';
import { ListPostsComponent } from '../components/list-posts/list-posts';
import { LoginPageComponent } from '../components/login-page/login-page';
import { CreatePostComponent } from '../components/create-post/create-post';
import { RegisterPageComponent } from '../components/register-page/register-page'; // Import the new component

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: ListPostsComponent },
  { path: 'login', component: LoginPageComponent },
  { path: 'create', component: CreatePostComponent },
  { path: 'register', component: RegisterPageComponent } // Add the route
];