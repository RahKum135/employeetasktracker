import { Injectable } from '@angular/core';
import keycloak from '../keycloak/keycloak';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isAdmin(): boolean {
    const roles =
      keycloak.tokenParsed?.realm_access?.roles || [];

    return roles.includes('admin');
  }

  isEmployee(): boolean {
    const roles =
      keycloak.tokenParsed?.realm_access?.roles || [];

    return roles.includes('employee');
  }
}