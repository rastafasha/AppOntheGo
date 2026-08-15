import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Leemos el usuario guardado tras el Login
  const usuarioJson = localStorage.getItem('usuario');

  if (!usuarioJson) {
    router.navigate(['/login']);
    return false;
  }

  const usuario = JSON.parse(usuarioJson);
  const roleEsperado = route.data['roleEsperado'];

  // Si su rol coincide con la ruta, pasa sin problemas
  if (usuario.role === roleEsperado) {
    return true;
  }

  // Si intenta violar el acceso, lo devolvemos a su módulo real
  if (usuario.role === 'CHOFER') {
    router.navigate(['/chofer']);
  } else {
    router.navigate(['/pasajero']);
  }

  return false;
};
