export enum DayType {
  Push = 0,
  Pull = 1,
  Legs = 2,
  Rest = 3
}

export const DAY_TYPE_OPTIONS = [
  { value: DayType.Push, label: 'Push' },
  { value: DayType.Pull, label: 'Pull' },
  { value: DayType.Legs, label: 'Legs' },
  { value: DayType.Rest, label: 'Rest' }
];

export function getDayTypeLabel(type: number): string {
  return DAY_TYPE_OPTIONS.find(o => o.value === type)?.label ?? 'Ismeretlen';
}

export interface ExerciseSessionResponse {
  id: string;
  exerciseName: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface ExerciseSessionCreate {
  exerciseName: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface ExerciseSessionUpdate {
  exerciseName: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface MealLogResponse {
  id: string;
  mealName: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface MealLogCreate {
  mealName: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface MealLogUpdate {
  mealName: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface DailyLogResponse {
  id: string;
  date: string;
  dayType: number;
  bodyWeight: number;
  exercises: ExerciseSessionResponse[];
  meals: MealLogResponse[];
}

export interface DailyLogCreate {
  date: string;
  dayType: number;
  bodyWeight: number;
}

export interface DailyLogUpdate {
  date: string;
  dayType: number;
  bodyWeight: number;
}