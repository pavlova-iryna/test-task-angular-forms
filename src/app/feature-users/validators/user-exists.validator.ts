import { inject, Injectable } from '@angular/core';
import type { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import type { Observable } from 'rxjs';
import { map, of } from 'rxjs';

import type { ICheckUserResponseData } from '../../shared/models/responses.model';
import { UserService } from '../services/user.service';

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

      return this.userService.validateUsername$(username).pipe(
        map((response: ICheckUserResponseData) => {
          return response.isAvailable ? null : { userExists: true };
        }),
      );
    };
  }
}
