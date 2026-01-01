import { Component, OnInit, inject } from '@angular/core';
import { TokenService } from './token.service';

@Component({
  selector: 'app-root',
  template: `
    <div *ngIf="!isLoggedIn" class="login-container">
      <div class="login-form">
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
        <button type="button" (click)="onLogin()">Login</button>
        <div *ngIf="errorMessage" class="error">{{errorMessage}}</div>
      </div>
    </div>
    <div *ngIf="isLoggedIn">
      <header class="app-header">
        <button class="logout-btn" (click)="logout()">Logout</button>
      </header>
      <div class="app-layout">
        <nav class="sidebar">
          <div class="nav-item" [class.active]="currentPage === 'users'" (click)="currentPage = 'users'">
            <span class="icon">👥</span>
            <span>Add Users</span>
          </div>
          <div class="nav-item" [class.active]="currentPage === 'details'" (click)="currentPage = 'details'">
            <span class="icon">📋</span>
            <span>User Details</span>
          </div>
        </nav>
        <main class="content">
          <app-users *ngIf="currentPage === 'users'"></app-users>
          <app-user-details *ngIf="currentPage === 'details'" [user]="null" (backToUsers)="currentPage = 'users'"></app-user-details>
        </main>
      </div>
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
    .app-header {
      background-color: #f8f9fa;
      padding: 1rem;
      border-bottom: 1px solid #dee2e6;
      display: flex;
      justify-content: flex-end;
    }
    .logout-btn {
      width: auto;
      padding: 0.5rem 1rem;
      background-color: #dc3545;
    }
    .logout-btn:hover {
      background-color: #c82333;
    }
    .app-layout {
      display: flex;
      height: calc(100vh - 60px);
    }
    .sidebar {
      width: 200px;
      background-color: #343a40;
      padding: 1rem 0;
    }
    .nav-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      color: #fff;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    .nav-item:hover {
      background-color: #495057;
    }
    .nav-item.active {
      background-color: #007bff;
    }
    .icon {
      margin-right: 0.5rem;
      font-size: 1.2rem;
    }
    .content {
      flex: 1;
      padding: 1rem;
      overflow-y: auto;
    }
  `]
})
export class AppComponent implements OnInit {
  username = '';
  password = '';
  errorMessage = '';
  isLoggedIn = false;
  currentPage = 'users';
  private tokenService = inject(TokenService);

  ngOnInit() {
    console.log('AppComponent initialized');
  }

  onLogin() {
    if (this.username.trim() && this.password.trim()) {
      this.tokenService.login('admin', 'password').subscribe({
        next: (response) => {
          this.tokenService.setToken(response.token);
          this.errorMessage = '';
          this.isLoggedIn = true;
        },
        error: (error) => {
          console.log('Login Error:', error);
          this.errorMessage = 'Login failed. Please check credentials.';
        }
      });
    } else {
      this.errorMessage = 'Please enter username and password';
    }
  }

  logout() {
    this.tokenService.clearToken();
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.errorMessage = '';
  }
}