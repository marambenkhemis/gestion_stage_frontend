import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  if (req.url.includes('/auth/')) {
    return next(req);
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401 || error.status === 403) {
        authService.logout();
      }

      if (error.status === 404) {
        alert('Ressource non trouvée.');
      }

      if (error.status === 500) {
        alert('Erreur serveur. Veuillez réessayer plus tard.');
      }

      return throwError(() => error);
    })
  );
};
