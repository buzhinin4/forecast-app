import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard';
import { LogGuard } from './core/guards/log-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    canActivate: [LogGuard],
    loadChildren: () => {
      return import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES);
    },
  },
  {
    path: 'city',
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./features/city-detail/city-detail.routes').then((m) => m.CITY_DETAIL_ROUTES),
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard-page/dashboard-page').then(
        (m) => m.DashboardPage,
      ),
  },
  {
    path: 'settings',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./features/settings/pages/settings-page/settings-page').then((m) => m.SettingsPage),
  },
  {
    path: '404',
    loadComponent: () =>
      import('./features/error404/pages/error404-page/error404-page').then((m) => m.Error404Page),
  },
  { path: '**', redirectTo: '/404' },
];
