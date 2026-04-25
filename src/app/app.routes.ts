import { Routes } from '@angular/router';

import { Landing as LandingComponent } from './pages/landing/landing';
import { LoginPlaceholder as LoginComponent } from './pages/login-placeholder/login-placeholder';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
  },
  {
    path: 'landing',
    component: LandingComponent,
  },
  {
    path: 'auth/login',
    component: LoginComponent,
  },
  {
    path: '**',
    component: LandingComponent,
  },
];
