import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';

export interface Scan {
  id: number;
  domain: string;
  ssoUserId: number;
  scanType: string;
  status: string;
  scanOptions: string[];
  createdAt: string;
  user: {
    id: number;
    email: string;
  };
}

export interface PaginatedScans {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  items: Scan[];
}

@Injectable({
  providedIn: 'root'
})
export class ScansService {
  private api = inject(ApiService);

  getAllScans(params: {
    page?: number;
    limit?: number;
    status?: string;
    startDate?: string;
    endDate?: string;
    ssoUserId?: number;
  }): Observable<PaginatedScans> {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.set('page', params.page.toString());
    if (params.limit) queryParams.set('limit', params.limit.toString());
    if (params.status) queryParams.set('status', params.status);
    if (params.startDate) queryParams.set('startDate', params.startDate);
    if (params.endDate) queryParams.set('endDate', params.endDate);
    if (params.ssoUserId) queryParams.set('ssoUserId', params.ssoUserId.toString());

    return this.api.get<PaginatedScans>(`/admin/scans?${queryParams.toString()}`);
  }
}
