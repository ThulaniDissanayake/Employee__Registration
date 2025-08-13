import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Merge appConfig with required providers
const updatedAppConfig = {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideHttpClient(),               // HttpClient provider for services
    importProvidersFrom(
      FormsModule,
      RouterModule                      // 👈 Import RouterModule so routerLink & routerLinkActiveOptions work
    )
  ]
};

bootstrapApplication(App, updatedAppConfig)
  .catch((err) => console.error(err));
