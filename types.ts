
export type MealStatus = 'ok' | 'fail' | 'justified' | 'forgot_promise' | 'none';

export interface MealRecord {
  id: string;
  name: string;
  status: MealStatus;
}

export interface Patient {
  id: string;
  name: string;
  meals: Record<string, MealStatus>;
  createdAt: number;
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export interface AppState {
  patients: Patient[];
  theme: Theme;
}
