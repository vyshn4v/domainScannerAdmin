import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Plan {
  id: number;
  planName: string;
  requestPerPlan: number;
  isPermanentPlan: boolean;
  expiryDate: string | null;
  planValidityDays: number;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  createdAt: string;
  updatedAt: string;
}

export interface CreatePlanDto {
  planName: string;
  requestPerPlan: number;
  isPermanentPlan: boolean;
  expiryDate?: string | Date;
  planValidityDays: number;
  price: number;
  billingCycle: 'monthly' | 'yearly';
}

export type UpdatePlanDto = Partial<CreatePlanDto>;

@Injectable({
  providedIn: 'root'
})
export class PlansService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/plan`;

  getPlans(): Observable<Plan[]> {
    return this.http.get<Plan[]>(this.apiUrl);
  }

  createPlan(data: CreatePlanDto): Observable<Plan> {
    return this.http.post<Plan>(this.apiUrl, data);
  }

  updatePlan(id: number, data: UpdatePlanDto): Observable<Plan> {
    return this.http.put<Plan>(`${this.apiUrl}/${id}`, data);
  }

  deletePlan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
