import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { bootstrapApplication, BrowserModule } from '@angular/platform-browser';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { AppComponent } from './app/app.component';
import { MockBackendInterceptor } from './app/shared/mock-backend/mock-backend.interceptor';

void bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(BrowserModule, NgbModule),
    provideHttpClient(withInterceptorsFromDi()),
    { multi: true, provide: HTTP_INTERCEPTORS, useClass: MockBackendInterceptor },
  ],
});
