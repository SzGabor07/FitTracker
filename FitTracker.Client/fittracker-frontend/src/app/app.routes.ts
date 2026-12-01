import { Routes } from '@angular/router';
import { DailyLogList } from './components/daily-log-list/daily-log-list';
import { DailyLogDetail } from './components/daily-log-detail/daily-log-detail';

export const routes: Routes = [
    { path: '', redirectTo: 'logs', pathMatch: 'full' },
    { path: 'logs', component: DailyLogList },
    { path: 'logs/:id', component: DailyLogDetail},
    { path: '**', redirectTo: 'logs' }
];
