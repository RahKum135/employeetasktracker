import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { TaskList } from './pages/task-list/task-list';
import { TaskForm } from './pages/task-form/task-form';
import { TaskDetails } from './pages/task-details/task-details';
import { Profile } from './pages/profile/profile';
import { adminGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: Dashboard },

  // TASK LIST
  { path: 'tasks', component: TaskList },

  // CREATE TASK
  {
    path: 'task-form',
    component: TaskForm,
    canActivate: [adminGuard]
  },

  // EDIT TASK (IMPORTANT FIX)
  {
    path: 'task-form/:id',
    component: TaskForm,
    canActivate: [adminGuard]
  },

  // DETAILS
  { path: 'task-details/:id', component: TaskDetails },

  { path: 'profile', component: Profile }
];