import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);

  const guardado = sessionStorage.getItem('usuario');
  if (guardado) {
    const usuario = JSON.parse(guardado);
    if (usuario.rol === 'ADMIN') {
      return true;
    }
  }

  router.navigate(['/login']);
  return false;
};