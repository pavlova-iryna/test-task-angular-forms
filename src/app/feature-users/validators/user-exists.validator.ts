import { inject, Injectable } from '@angular/core';
import type { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import type { Observable } from 'rxjs';
import { map, of, switchMap, timer } from 'rxjs';

import type { ICheckUserResponseData } from '../../shared/models/responses.model';
import { UserService } from '../services/user.service';

const USERNAME_CHECK_DEBOUNCE_MS = 300;

@Injectable({
  providedIn: 'root',
})
export class UserExistsValidator {
  private readonly userService = inject(UserService);

  createValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      const username: string = control.value;

      if (!username) {
        return of({ invalidUser: true });
      }

      return timer(USERNAME_CHECK_DEBOUNCE_MS).pipe(
        switchMap(() => this.userService.validateUsername$(username)),
        map((response: ICheckUserResponseData) => {
          return response.isAvailable ? null : { userExists: true };
        }),
      );
    };
  }
}
