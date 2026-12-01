import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
    DailyLogResponse,
    DailyLogCreate,
    DailyLogUpdate
} from '../models/fittracker.models';

@Injectable({
    providedIn: 'root'
})
export class DailyLogService {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/DailyLogs`;

    getAll() : Observable<DailyLogResponse[]> {
        return this.http.get<DailyLogResponse[]>(this.baseUrl);
    }

    getById(id: string) : Observable<DailyLogResponse> {
        return this.http.get<DailyLogResponse>(`${this.baseUrl}/${id}`);
    }

    create(dto: DailyLogCreate) : Observable<DailyLogResponse> {
        return this.http.post<DailyLogResponse>(this.baseUrl, dto);
    }

    update(id: string, dto: DailyLogUpdate) : Observable<DailyLogResponse> {
        return this.http.put<DailyLogResponse>(`${this.baseUrl}/${id}`, dto);
    }

    delete(id: string) : Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    seed() : Observable<string> {
        return this.http.post(`${this.baseUrl}/seed`, {}, { responseType: 'text' });
    }
}