import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  MealLogCreate,
  MealLogResponse,
  MealLogUpdate
} from '../models/fittracker.models';

@Injectable({
  providedIn: 'root'
})
export class MealLogService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/MealLog`;

  create(dailyLogId: string, dto: MealLogCreate): Observable<MealLogResponse> {
    return this.http.post<MealLogResponse>(`${this.baseUrl}/${dailyLogId}`, dto);
  }

    getbyId(id: string): Observable<MealLogResponse> {
        return this.http.get<MealLogResponse>(`${this.baseUrl}/${id}`);
    }

    update(id: string, dto: MealLogUpdate): Observable<MealLogResponse> {
        return this.http.put<MealLogResponse>(`${this.baseUrl}/${id}`, dto);
    }

    delete(id: string): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }
}