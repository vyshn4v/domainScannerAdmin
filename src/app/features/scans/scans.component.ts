import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScansService, PaginatedScans } from './scans.service';
import { UsersService, User } from '../users/users.service';

@Component({
  selector: 'app-scans',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './scans.component.html'
})
export class ScansComponent implements OnInit {
  private scansService = inject(ScansService);
  private usersService = inject(UsersService);

  scansData: PaginatedScans | null = null;
  users: User[] = [];
  isLoading = true;

  // Filters
  page = 1;
  limit = 10;
  statusFilter = '';
  startDateFilter = '';
  endDateFilter = '';
  userFilter = '';

  Math = Math;

  ngOnInit() {
    this.loadUsers();
    this.loadScans();
  }

  loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (data) => this.users = data,
      error: (err) => console.error(err)
    });
  }

  loadScans() {
    this.isLoading = true;
    this.scansService.getAllScans({
      page: this.page,
      limit: this.limit,
      status: this.statusFilter || undefined,
      startDate: this.startDateFilter || undefined,
      endDate: this.endDateFilter || undefined,
      ssoUserId: this.userFilter ? parseInt(this.userFilter, 10) : undefined
    }).subscribe({
      next: (data) => {
        this.scansData = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load scans', err);
        this.isLoading = false;
      }
    });
  }

  onFilterChange() {
    this.page = 1;
    this.loadScans();
  }

  nextPage() {
    if (this.scansData && this.page < this.scansData.totalPages) {
      this.page++;
      this.loadScans();
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadScans();
    }
  }
}
