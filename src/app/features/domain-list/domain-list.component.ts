import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent, Column } from '../../shared/components/data-table/data-table.component';
import { AdminService } from './domain.service';

@Component({
  selector: 'app-domain-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './domain-list.component.html',
  styleUrl: './domain-list.component.css'
})
export class DomainListComponent implements OnInit {
  private adminService = inject(AdminService);

  tableColumns: Column[] = [];
  domains: any[] = [];
  isLoading = true;

  ngOnInit() {
    // Fetch from the admin scans endpoint
    this.adminService.getAllScans('50', '0', '').subscribe({
      next: (response) => {
        const data = response?.data || response || [];
        if (data.length > 0) {
          // Dynamically generate columns based on the first item
          this.tableColumns = Object.keys(data[0]).map(key => ({
            key, label: key.charAt(0).toUpperCase() + key.slice(1)
          }));
        } else {
          this.tableColumns = [{ key: 'id', label: 'ID' }, { key: 'status', label: 'Status' }];
        }
        this.domains = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to fetch admin scans', err);
        // Fallback for demonstration since endpoint might not exist yet
        this.tableColumns = [
          { key: 'error', label: 'Backend Error' },
          { key: 'message', label: 'Message' }
        ];
        this.domains = [
          { error: err.status, message: 'Please ensure /api/admin/scans exists on backend' }
        ];
        this.isLoading = false;
      }
    });
  }
}
