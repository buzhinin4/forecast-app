import { Routes } from '@angular/router';

export const CITY_DETAIL_ROUTES: Routes = [
  { path: '', redirectTo: 'detail', pathMatch: 'full' },
  {
    path: 'detail/:lat/:lon/:city/:country',
    loadComponent: () =>
      import('./pages/city-detail-page/city-detail-page').then((m) => m.CityDetailPage),
  },
  {
    path: 'compare',
    loadComponent: () =>
      import('./pages/compare-city-page/compare-city-page').then((m) => m.CompareCityPage),
  },
];
