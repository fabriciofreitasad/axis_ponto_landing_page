import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'landing',
    pathMatch: 'full',
  },
  {
    path: 'landing',
    loadComponent: () =>
      import('./pages/landing/landing').then((component) => component.Landing),
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./pages/login-placeholder/login-placeholder').then(
        (component) => component.LoginPlaceholder,
      ),
  },
  {
    path: '**',
    redirectTo: 'landing',
  },
];
