import { Component, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  template: `
    <div class="login-container">
      <form class="login-form" (ngSubmit)="onLogin()">
        <h2>Login</h2>
        <div class="form-group">
          <input 
            type="text" 
            [(ngModel)]="username" 
            name="username"
            placeholder="Username" 
            required>
        </div>
        <div class="form-group">
          <input 
            type="password" 
            [(ngModel)]="password" 
            name="password"
            placeholder="Password" 
            required>
        </div>
        <button type="submit">Login</button>
        <div *ngIf="errorMessage" class="error">{{errorMessage}}</div>
      </form>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background-color: #f5f5f5;
    }
    .login-form {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      width: 300px;
    }
    h2 {
      text-align: center;
      margin-bottom: 1.5rem;
      color: #333;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      box-sizing: border-box;
    }
    button {
      width: 100%;
      padding: 0.75rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:hover {
      background-color: #0056b3;
    }
    .error {
      margin-top: 1rem;
      padding: 0.5rem;
      text-align: center;
      border-radius: 4px;
      background-color: #f8d7da;
      color: #721c24;
    }
  `]
})
export class LoginComponent {
  @Output() loginSuccess = new EventEmitter<void>();
  
  username = '';
  password = '';
  errorMessage = '';

  constructor(private http: HttpClient) {}

  onLogin() {
    if (this.username.trim() && this.password.trim()) {
      this.http.get<any[]>('http://localhost:8080/api/users').subscribe({
        next: (users) => {
          const userExists = users.some(user => user.username === this.username);
          if (userExists) {
            this.errorMessage = '';
            this.loginSuccess.emit();
          } else {
            this.errorMessage = 'User not found';
          }
        },
        error: () => {
          this.errorMessage = 'Login failed. Please try again.';
        }
      });
    } else {
      this.errorMessage = 'Please enter username and password';
    }
  }
}