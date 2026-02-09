import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/authorization-page/authorization-page').then((m) => m.AuthorizationPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/registration-page/registration-page').then((m) => m.RegistrationPage),
  },
];
