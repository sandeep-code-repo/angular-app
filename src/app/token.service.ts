import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private http = inject(HttpClient);
  private token: string | null = null;

  login(username: string, password: string): Observable<any> {
    return this.http.post('http://localhost:8080/auth/login', {
      username,
      password
    });
  }

  setToken(token: string) {
    this.token = token;
  }

  getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.token}`
    });
  }

  clearToken() {
    this.token = null;
  }

  authenticatedRequest<T>(requestFn: (headers: HttpHeaders) => Observable<T>): Observable<T> {
    return this.login('admin', 'password').pipe(
      switchMap((response) => {
        this.setToken(response.token);
        return requestFn(this.getAuthHeaders());
      })
    );
  }
}