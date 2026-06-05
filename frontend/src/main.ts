import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // This now matches the export in app.ts

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));