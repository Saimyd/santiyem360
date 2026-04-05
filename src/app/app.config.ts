import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { initializeApp } from 'firebase/app';
import { environment } from '../environments/environment';

// Doğrudan Firebase SDK'sını başlatıyoruz (AngularFire rx-interop hatasını çözmek için)
try {
  initializeApp(environment.firebaseConfig);
} catch (e) {
  console.warn("Mock config detected. App works in preview mode.");
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes)
  ]
};
