import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService, User, SsoUser } from './users.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {
  private usersService = inject(UsersService);

  users: User[] = [];
  ssoUsers: SsoUser[] = [];
  
  isLoadingUsers = true;
  isLoadingSso = true;
  showSsoModal = false;

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoadingUsers = true;
    this.usersService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoadingUsers = false;
      },
      error: (err) => {
        console.error('Failed to load users', err);
        this.isLoadingUsers = false;
      }
    });
  }

  openSsoModal() {
    this.showSsoModal = true;
    this.isLoadingSso = true;
    this.usersService.getSsoUsers().subscribe({
      next: (data) => {
        // Filter out users that are already in our local DB
        const existingEmails = new Set(this.users.map(u => u.email));
        this.ssoUsers = data.filter(sso => !existingEmails.has(sso.email));
        this.isLoadingSso = false;
      },
      error: (err) => {
        console.error('Failed to load SSO users', err);
        this.isLoadingSso = false;
      }
    });
  }

  closeSsoModal() {
    this.showSsoModal = false;
  }

  addUser(ssoUser: SsoUser) {
    this.usersService.addUserFromSso(ssoUser.id, ssoUser.email).subscribe({
      next: () => {
        this.loadUsers();
        this.closeSsoModal();
      },
      error: (err) => {
        console.error('Failed to add user', err);
      }
    });
  }

  toggleRevoke(user: User) {
    this.usersService.revokeUser(user.id, !user.isRevoked).subscribe({
      next: () => {
        this.loadUsers();
      },
      error: (err) => {
        console.error('Failed to update user', err);
      }
    });
  }
}
