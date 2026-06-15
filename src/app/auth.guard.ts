import { CanActivateFn } from '@angular/router';
import keycloak from './keycloak/keycloak';

export const adminGuard: CanActivateFn = () => {

  const roles =
    keycloak.tokenParsed?.realm_access?.roles || [];

  return roles.includes('admin');
};