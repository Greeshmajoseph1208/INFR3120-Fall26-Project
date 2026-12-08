import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ActivityList } from './components/activity-list/activity-list';
import { AddActivity } from './components/add-activity/add-activity';
import { EditActivity } from './components/edit-activity/edit-activity';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'activities', component: ActivityList },
  { path: 'activities/add', component: AddActivity },
  { path: 'activities/edit/:id', component: EditActivity }
];