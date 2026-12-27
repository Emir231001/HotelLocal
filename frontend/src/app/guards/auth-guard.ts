import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  // Si hay un usuario guardado en la sesión, puede entrar
  if (sessionStorage.getItem('usuario')) {
    return true;
  }

  // Si no, lo manda al login
  router.navigate(['/login']);
  return false;
};