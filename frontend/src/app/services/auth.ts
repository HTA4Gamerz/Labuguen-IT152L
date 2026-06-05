import { HttpClient } from '@angular/common/http';

export const Auth = {
  login: (http: HttpClient, credentials: any) => {
    return http.post('http://localhost:5125/api/posts/login', credentials);
  }
};