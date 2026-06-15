import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import keycloak from './app/keycloak/keycloak';

keycloak.init({
  onLoad: 'login-required'
})
.then(() => {
   console.log(keycloak.tokenParsed);
  bootstrapApplication(App, appConfig); 
}) 
.catch(err => {
  console.error('Keycloak init failed', err);
});