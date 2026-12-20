import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Invitacion } from './invitacion';

export const aceptoGuard: CanActivateFn = () => {
  const inv = inject(Invitacion);
  return inv.acepta() === true || inject(Router).createUrlTree(['/']);
};