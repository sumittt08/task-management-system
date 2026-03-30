import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/task-list/task-list')
        .then(m => m.TaskListComponent)
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./components/task-form/task-form')
        .then(m => m.TaskFormComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./components/task-form/task-form')
        .then(m => m.TaskFormComponent)
  }
];