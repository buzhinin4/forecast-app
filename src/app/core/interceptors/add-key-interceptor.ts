import { HttpInterceptorFn } from '@angular/common/http';

export const addKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const API_KEY = 'AIzaSyDB_DVl66dFqLE0csMBCAJzZvaYiXOYISc';

  if (req.url.includes('/google-maps-api/') || req.url.includes('/google-weather-api/')) {
    const modifiedReq = req.clone({
      params: req.params.set('key', API_KEY),
    });
    return next(modifiedReq);
  }

  return next(req);
};
