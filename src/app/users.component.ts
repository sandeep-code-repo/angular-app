import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TokenService } from './token.service';

@Component({
  selector: 'app-users',
  template: `
    <div>
      <h2>Add User</h2>
      <div style="margin-bottom: 20px;">
        <input #nameInput type="text" placeholder="Name" style="margin-right: 10px; padding: 8px;">
        <input #emailInput type="email" placeholder="Email" style="margin-right: 10px; padding: 8px;">
        <button (click)="addUser(nameInput.value, emailInput.value); nameInput.value=''; emailInput.value=''" style="padding: 8px 16px;">Add</button>
      </div>
      <table border="1" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background-color: #f5f5f5;">
            <th style="padding: 10px; text-align: left;">ID</th>
            <th style="padding: 10px; text-align: left;">Name</th>
            <th style="padding: 10px; text-align: left;">Email</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users">
            <td style="padding: 10px;">{{user.id || 'N/A'}}</td>
            <td style="padding: 10px;">{{user.name}}</td>
            <td style="padding: 10px;">{{user.email}}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  private apiUrl = 'http://localhost:8080/api/users';
  private http = inject(HttpClient);
  private tokenService = inject(TokenService);

  constructor() {
    console.log('UsersComponent constructor called');
  }

  ngOnInit() {
    console.log('UsersComponent ngOnInit called');
    this.loadUsers();
  }

  loadUsers() {
    this.tokenService.authenticatedRequest<any[]>((headers) => 
      this.http.get<any[]>(this.apiUrl, { headers })
    ).subscribe({
      next: (users) => {
        this.users = users;
      },
      error: (error) => {
        console.log('Failed to load users:', error);
      }
    });
  }

  addUser(name: string, email: string) {
    if (name && email) {
      this.tokenService.authenticatedRequest<any>((headers) => 
        this.http.post(this.apiUrl, {name, email}, { headers })
      ).subscribe({
        next: (user) => {
          this.users.push(user);
        },
        error: (error) => {
          this.users.push({name, email, id: Date.now()});
        }
      });
    }
  }
}