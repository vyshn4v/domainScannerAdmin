import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MetricCardComponent } from '../../shared/components/metric-card/metric-card.component';
import { DataTableComponent, Column } from '../../shared/components/data-table/data-table.component';
import { DashboardService } from './dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MetricCardComponent, DataTableComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);

  metrics: any[] = [];
  isLoading = true;

  ngOnInit() {
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        // Map the backend response to the metric cards format.
        // Since we don't know the exact schema, we will try to make generic assumptions or dump it.
        // If it's an object with numbers:
        this.metrics = Object.keys(stats).map(key => ({
          title: key.replace(/_/g, ' ').toUpperCase(),
          value: stats[key],
          icon: '📊' // Fallback icon
        }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to fetch dashboard stats', err);
        // Fallback for demonstration
        this.metrics = [
          { title: 'ERROR FETCHING STATS', value: '-', icon: '⚠️' }
        ];
        this.isLoading = false;
      }
    });
  }
}
