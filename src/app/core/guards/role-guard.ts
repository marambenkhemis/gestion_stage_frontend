import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';
import { Role } from '../models/user';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if(!authService.isAuthenticated()){
    return router.navigate(['/login']);
  }

  if(authService.getRole() !== Role.ADMIN){
    return router.createUrlTree(['/unauthorized']);
  }
  return true;
};
