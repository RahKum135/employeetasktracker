import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { TaskList } from './pages/task-list/task-list';
import { TaskForm } from './pages/task-form/task-form';
import { TaskDetails } from './pages/task-details/task-details';
import { Profile } from './pages/profile/profile';


export const routes: Routes = [ 
    { path: '', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'tasks', component: TaskList },
  { path: 'task-form', component: TaskForm },
  { path: 'task-details/:id', component: TaskDetails },
  { path: 'profile', component: Profile }
];
