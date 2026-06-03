import 'zone.js'; // <-- Dejas esto aquí. Ahora que está instalada, no te dará error de módulo.
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));