import { Injectable, inject } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';

export interface ScanListResponse {
  data: any[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private api = inject(ApiService);

  getAllScans(limit: string, offset: string, search: string): Observable<ScanListResponse | any> {
    const params = new HttpParams()
      .set('limit', limit)
      .set('offset', offset)
      .set('search', search);
      
    // Assuming backend will add this endpoint for admin based on your feedback
    return this.api.get<any>('/admin/scans', params);
  }
}
