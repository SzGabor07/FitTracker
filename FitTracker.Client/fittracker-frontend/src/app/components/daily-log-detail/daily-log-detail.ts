import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DailyLogService } from '../../services/daily-log.service';
import { ExerciseSessionService } from '../../services/exercise-session.service';
import { MealLogService } from '../../services/meal-log.service';
import {
  DailyLogResponse,
  DailyLogUpdate,
  DAY_TYPE_OPTIONS,
  DayType,
  ExerciseSessionCreate,
  ExerciseSessionResponse,
  MealLogCreate,
  MealLogResponse
} from '../../models/fittracker.models';

@Component({
  selector: 'app-daily-log-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './daily-log-detail.html',
  styleUrl: './daily-log-detail.css'
})
export class DailyLogDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private dailyLogService = inject(DailyLogService);
  private exerciseService = inject(ExerciseSessionService);
  private mealService = inject(MealLogService);
  private cdr = inject(ChangeDetectorRef);

  dayTypeOptions = DAY_TYPE_OPTIONS;

  logId = '';
  log: DailyLogResponse | null = null;
  message = '';
  error = '';

  editLogData: DailyLogUpdate = { date: '', dayType: DayType.Push, bodyWeight: 80 };

  newExercise: ExerciseSessionCreate = { exerciseName: '', sets: 3, reps: 10, weight: 20 };
  editingExerciseId: string | null = null;

  newMeal: MealLogCreate = { mealName: '', calories: 500, protein: 40, carbs: 50, fats: 15 };
  editingMealId: string | null = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.logId = params.get('id') || '';
      if (this.logId) {
        this.loadLog();
      }
    });
  }

  loadLog(): void {
    this.dailyLogService.getById(this.logId).subscribe({
      next: (data) => {
        this.log = data;
        this.editLogData = {
          date: data.date.split('T')[0],
          dayType: data.dayType,
          bodyWeight: data.bodyWeight
        };
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = this.extractError(err, 'Nem sikerült betölteni a nap adatait.');
        this.cdr.detectChanges();
      }
    });
  }

  updateDailyLog(): void {
    this.error = '';
    this.message = '';
    this.dailyLogService.update(this.logId, this.editLogData).subscribe({
      next: () => {
        this.message = 'Napi adatok frissítve!';
        this.loadLog();
      },
      error: (err) => {
        this.error = this.extractError(err, 'Hiba a nap frissítésekor.');
        this.cdr.detectChanges();
      }
    });
  }

  saveExercise(): void {
    this.error = '';
    this.message = '';

    if (!this.newExercise.exerciseName || !this.newExercise.exerciseName.trim()) {
      this.error = 'Add meg a gyakorlat nevét!';
      this.cdr.detectChanges();
      return;
    }

    if (this.editingExerciseId) {
      this.exerciseService.update(this.editingExerciseId, this.newExercise).subscribe({
        next: () => {
          this.message = 'Gyakorlat frissítve!';
          this.resetExerciseForm();
          this.loadLog();
        },
        error: (err) => {
          this.error = this.extractError(err, 'Hiba a gyakorlat frissítésekor.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.exerciseService.addToLog(this.logId, this.newExercise).subscribe({
        next: () => {
          this.message = 'Gyakorlat hozzáadva!';
          this.resetExerciseForm();
          this.loadLog();
        },
        error: (err) => {
          this.error = this.extractError(err, 'Hiba a gyakorlat mentésekor.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  startEditExercise(ex: ExerciseSessionResponse): void {
    this.editingExerciseId = ex.id;
    this.newExercise = {
      exerciseName: ex.exerciseName,
      sets: ex.sets,
      reps: ex.reps,
      weight: ex.weight
    };
  }

  resetExerciseForm(): void {
    this.editingExerciseId = null;
    this.newExercise = { exerciseName: '', sets: 3, reps: 10, weight: 20 };
  }

  deleteExercise(id: string): void {
    this.error = '';
    this.message = '';
    this.exerciseService.delete(id).subscribe({
      next: () => {
        this.message = 'Gyakorlat törölve.';
        this.loadLog();
      },
      error: (err) => {
        this.error = this.extractError(err, 'Hiba a gyakorlat törlésekor.');
        this.cdr.detectChanges();
      }
    });
  }

  saveMeal(): void {
    this.error = '';
    this.message = '';

    if (!this.newMeal.mealName || !this.newMeal.mealName.trim()) {
      this.error = 'Add meg az étkezés nevét!';
      this.cdr.detectChanges();
      return;
    }

    if (this.editingMealId) {
      this.mealService.update(this.editingMealId, this.newMeal).subscribe({
        next: () => {
          this.message = 'Étkezés frissítve!';
          this.resetMealForm();
          this.loadLog();
        },
        error: (err) => {
          this.error = this.extractError(err, 'Hiba az étkezés frissítésekor.');
          this.cdr.detectChanges();
        }
      });
    } else {
      this.mealService.create(this.logId, this.newMeal).subscribe({
        next: () => {
          this.message = 'Étkezés hozzáadva!';
          this.resetMealForm();
          this.loadLog();
        },
        error: (err) => {
          this.error = this.extractError(err, 'Hiba az étkezés mentésekor.');
          this.cdr.detectChanges();
        }
      });
    }
  }

  startEditMeal(meal: MealLogResponse): void {
    this.editingMealId = meal.id;
    this.newMeal = {
      mealName: meal.mealName,
      calories: meal.calories,
      protein: meal.protein,
      carbs: meal.carbs,
      fats: meal.fats
    };
  }

  resetMealForm(): void {
    this.editingMealId = null;
    this.newMeal = { mealName: '', calories: 500, protein: 40, carbs: 50, fats: 15 };
  }

  deleteMeal(id: string): void {
    this.error = '';
    this.message = '';
    this.mealService.delete(id).subscribe({
      next: () => {
        this.message = 'Étkezés törölve.';
        this.loadLog();
      },
      error: (err) => {
        this.error = this.extractError(err, 'Hiba az étkezés törlésekor.');
        this.cdr.detectChanges();
      }
    });
  }

  private extractError(err: any, fallback: string): string {
    if (typeof err?.error === 'string' && err.error.trim().length > 0) {
      return err.error;
    }
    if (err?.error?.title) {
      return err.error.title;
    }
    return fallback;
  }

  get totalCalories(): number {
    return this.log?.meals.reduce((s, m) => s + m.calories, 0) ?? 0;
  }
  get totalProtein(): number {
    return this.log?.meals.reduce((s, m) => s + m.protein, 0) ?? 0;
  }
  get totalCarbs(): number {
    return this.log?.meals.reduce((s, m) => s + m.carbs, 0) ?? 0;
  }
  get totalFats(): number {
    return this.log?.meals.reduce((s, m) => s + m.fats, 0) ?? 0;
  }
}