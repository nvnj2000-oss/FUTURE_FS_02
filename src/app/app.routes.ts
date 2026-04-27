import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LeadFormComponent } from './components/lead-form/lead-form.component';
import { LeadsListComponent } from './components/leads-list/leads-list.component';
import { LoginComponent } from './components/login/login.component';
import { ReportsComponent } from './components/reports/reports.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'leads', component: LeadsListComponent, canActivate: [authGuard] },
  { path: 'leads/add', component: LeadFormComponent, canActivate: [authGuard] },
  { path: 'leads/edit/:id', component: LeadFormComponent, canActivate: [authGuard] },
  { path: 'reports', component: ReportsComponent, canActivate: [authGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' }
];
