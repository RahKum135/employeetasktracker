import { Component } from '@angular/core';
import keycloak from '../../keycloak/keycloak';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard { 
  
  logout(){
    keycloak.logout();
  }
}
