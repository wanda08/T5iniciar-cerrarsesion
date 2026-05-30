import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideAuth0({
      domain: '08059wendo34.us.auth0.com',
      clientId: 'FmJswn90vEEBxyz4YZOKY0WZ1ufToejJ',
      authorizationParams: {
        redirect_uri: 'http://localhost:4200'
      }
    })
  ]
};