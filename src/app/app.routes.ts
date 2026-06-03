import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { LayoutComponent } from './shared/components/layout/layout.component';
import { UsersComponent } from './features/users/users.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [authGuard]
  },
  {
    path: 'plans',
    loadComponent: () => import('./features/plans/plans.component').then(m => m.PlansComponent),
    canActivate: [authGuard]
  },
  {
    path: 'scans',
    loadComponent: () => import('./features/scans/scans.component').then(m => m.ScansComponent),
    canActivate: [authGuard]
  },
  // Add a placeholder for settings
  {
    path: 'settings',
    component: DashboardComponent,
    canActivate: [authGuard]
  }
];
