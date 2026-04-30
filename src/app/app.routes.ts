import { Routes } from '@angular/router';

import { SignupComponent } from './signup/signup';
import { LoginComponent } from './login/login';
import { DashboardComponent } from './dashboard/dashboard';
import { AddComplaintComponent } from './add-complaint/add-complaint';
import { ComplaintListComponent } from './complaint-list/complaint-list';

export const routes: Routes = [
  { path: '', component: SignupComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'add-complaint', component: AddComplaintComponent },
  { path: 'complaints', component: ComplaintListComponent }
];