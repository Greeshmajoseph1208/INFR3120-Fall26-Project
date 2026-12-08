import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { ActivityList } from './components/activity-list/activity-list';
import { AddActivity } from './components/add-activity/add-activity';
import { EditActivity } from './components/edit-activity/edit-activity';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Logout } from './components/logout/logout';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'home', component: Home },

  { path: 'login', component: Login },

  { path: 'register', component: Register },

  { path: 'logout', component: Logout },

  { path: 'activities', component: ActivityList },

  {
    path: 'activities/add',
    component: AddActivity,
    canActivate: [authGuard]
  },

  {
    path: 'activities/edit/:id',
    component: EditActivity,
    canActivate: [authGuard]
  },

  { path: '**', redirectTo: 'home' }

];