import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TokenService } from './token.service';

@Component({
  selector: 'app-user-details',
  template: `
    <div>
      <h2>User Details</h2>
      <table border="1" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background-color: #f5f5f5;">
            <th style="padding: 10px; text-align: left;">ID</th>
            <th style="padding: 10px; text-align: left;">Name</th>
            <th style="padding: 10px; text-align: left;">Email</th>
            <th style="padding: 10px; text-align: left;">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of users; trackBy: trackByUserId">
            <td style="padding: 10px;">{{user.id || 'N/A'}}</td>
            <td style="padding: 10px;">
              <input *ngIf="user.editing" [(ngModel)]="user.name" style="width: 100%; padding: 4px;">
              <span *ngIf="!user.editing">{{user.name}}</span>
            </td>
            <td style="padding: 10px;">
              <input *ngIf="user.editing" [(ngModel)]="user.email" style="width: 100%; padding: 4px;">
              <span *ngIf="!user.editing">{{user.email}}</span>
            </td>
            <td style="padding: 10px;">
              <button *ngIf="!user.editing" (click)="editUser(user)" style="padding: 4px 8px; margin-right: 5px;">Edit</button>
              <button *ngIf="user.editing" (click)="saveUser(user)" style="padding: 4px 8px; margin-right: 5px; background-color: #28a745; color: white; border: none;">Save</button>
              <button *ngIf="user.editing" (click)="cancelEdit(user)" style="padding: 4px 8px; background-color: #6c757d; color: white; border: none;">Cancel</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class UserDetailsComponent implements OnInit {
  @Input() user: any;
  @Output() backToUsers = new EventEmitter<void>();
  users: any[] = [];
  private apiUrl = 'http://localhost:8080/api/users';
  private http = inject(HttpClient);
  private tokenService = inject(TokenService);

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.tokenService.authenticatedRequest<any[]>((headers) => 
      this.http.get<any[]>(this.apiUrl, { headers })
    ).subscribe({
      next: (users) => {
        this.users = users.map(user => ({...user, editing: false, originalName: user.name, originalEmail: user.email}));
      },
      error: (error) => {
        console.log('Failed to load users:', error);
      }
    });
  }

  editUser(user: any) {
    user.editing = true;
  }

  saveUser(user: any) {
    if (user.id) {
      const userBody = {
        id: user.id,
        name: user.name,
        email: user.email
      };
      this.tokenService.authenticatedRequest<any>((headers) => 
        this.http.put(`${this.apiUrl}/${user.id}`, userBody, { headers })
      ).subscribe({
        next: (updatedUser) => {
          user.originalName = user.name;
          user.originalEmail = user.email;
          user.editing = false;
        },
        error: (error) => {
          console.log('Failed to update user:', error);
          user.originalName = user.name;
          user.originalEmail = user.email;
          user.editing = false;
        }
      });
    } else {
      user.editing = false;
    }
  }

  cancelEdit(user: any) {
    user.name = user.originalName;
    user.email = user.originalEmail;
    user.editing = false;
  }

  trackByUserId(index: number, user: any): any {
    return user.id || index;
  }
}