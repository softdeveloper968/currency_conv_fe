import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes'; // your routes array
import { AppComponent } from './app/app';

// Provide HttpClient and Router services along with route config
bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes, withComponentInputBinding()) // add routes here
  ]
}).catch(err => console.error(err));
