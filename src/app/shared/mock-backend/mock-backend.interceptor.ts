import type { HttpInterceptor, HttpRequest } from '@angular/common/http';
import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { delay, of, tap } from 'rxjs';

import type { ICheckUserRequestData } from '../models/requests.model';
import type { ICheckUserResponseData, ISubmitFormResponseData } from '../models/responses.model';

const RESPONSE_DELAY_MS = 500;

@Injectable({
  providedIn: 'root',
})
export class MockBackendInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>): Observable<HttpResponse<ICheckUserResponseData | ISubmitFormResponseData>> {
    if (request.url.endsWith('/api/checkUsername') && request.method === 'POST') {
      return this.handleCheckUsername$(request);
    }

    if (request.url.endsWith('/api/submitForm') && request.method === 'POST') {
      return this.handleSubmitForm$(request);
    }

    return of(new HttpResponse({ body: { result: 'You are using the wrong endpoint' }, status: 404 }));
  }

  private handleCheckUsername$(request: HttpRequest<unknown>): Observable<HttpResponse<ICheckUserResponseData>> {
    const body = request.body as ICheckUserRequestData;
    const isAvailable = body.username.includes('new');
    const response = new HttpResponse({ body: { isAvailable }, status: 200 });

    return of(response).pipe(
      delay(RESPONSE_DELAY_MS),
      // eslint-disable-next-line no-console
      tap(() => console.log('checkUsername response:', { isAvailable })),
    );
  }

  private handleSubmitForm$(request: HttpRequest<unknown>): Observable<HttpResponse<ISubmitFormResponseData>> {
    const response = new HttpResponse({ body: { result: 'nice job' }, status: 200 });

    return of(response).pipe(
      delay(RESPONSE_DELAY_MS),
      // eslint-disable-next-line no-console
      tap(() => console.log('submitForm response', request)),
    );
  }
}
