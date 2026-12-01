import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ExerciseSessionCreate,
  ExerciseSessionResponse,
  ExerciseSessionUpdate
} from '../models/fittracker.models';

@Injectable({
  providedIn: 'root'
})
export class ExerciseSessionService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/ExerciseSessions`;

  addToLog(dailyLogId: string, dto: ExerciseSessionCreate): Observable<ExerciseSessionResponse> {
    return this.http.post<ExerciseSessionResponse>(`${this.baseUrl}/${dailyLogId}`, dto);
  }

  getById(id: string): Observable<ExerciseSessionResponse> {
    return this.http.get<ExerciseSessionResponse>(`${this.baseUrl}/${id}`);
  }

  update(id: string, dto: ExerciseSessionUpdate): Observable<ExerciseSessionResponse> {
    return this.http.put<ExerciseSessionResponse>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}