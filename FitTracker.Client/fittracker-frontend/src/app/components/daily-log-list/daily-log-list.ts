import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DailyLogService } from '../../services/daily-log.service';
import {
  DailyLogCreate,
  DailyLogResponse,
  DAY_TYPE_OPTIONS,
  DayType,
  getDayTypeLabel
} from '../../models/fittracker.models';

@Component({
  selector: 'app-daily-log-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './daily-log-list.html',
  styleUrl: './daily-log-list.css'
})
export class DailyLogList implements OnInit {
  private dailyLogService = inject(DailyLogService);
  private cdr = inject(ChangeDetectorRef);

  dayTypeOptions = DAY_TYPE_OPTIONS;
  getDayTypeLabel = getDayTypeLabel;
  restDayValue = DayType.Rest;

  logs: DailyLogResponse[] = [];
  loading = false;
  message = '';
  error = '';

  newLog: DailyLogCreate = {
    date: new Date().toISOString().split('T')[0],
    dayType: DayType.Push,
    bodyWeight: 80
  };

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.loading = true;
    this.dailyLogService.getAll().subscribe({
      next: (data) => {
        this.logs = data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Nem sikerült betölteni a naplókat. Fut a backend API?';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  createLog(): void {
    this.error = '';
    this.message = '';
    this.dailyLogService.create(this.newLog).subscribe({
      next: () => {
        this.message = 'Új nap sikeresen hozzáadva!';
        this.loadLogs();
      },
      error: () => {
        this.error = 'Hiba történt a nap mentésekor.';
        this.cdr.detectChanges();
      }
    });
  }

  deleteLog(id: string): void {
    if (!confirm('Biztosan törlöd ezt a napot az összes edzésével és étkezésével együtt?')) return;

    this.dailyLogService.delete(id).subscribe({
      next: () => {
        this.logs = this.logs.filter(l => l.id !== id);
        this.message = 'Nap törölve.';
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Hiba történt a törlés során.';
        this.cdr.detectChanges();
      }
    });
  }

  seedData(): void {
    this.error = '';
    this.message = '';
    this.dailyLogService.seed().subscribe({
      next: (res) => {
        this.message = res;
        this.loadLogs();
      },
      error: (err) => {
        this.error = err.error || 'Nem sikerült a tesztadatok generálása.';
        this.cdr.detectChanges();
      }
    });
  }

  getTotalCalories(log: DailyLogResponse): number {
    return log.meals?.reduce((sum, m) => sum + m.calories, 0) ?? 0;
  }

  getTotalProtein(log: DailyLogResponse): number {
    return log.meals?.reduce((sum, m) => sum + m.protein, 0) ?? 0;
  }
}