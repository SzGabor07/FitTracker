export enum DayType {
    Rest = 0,
    Training = 1,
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