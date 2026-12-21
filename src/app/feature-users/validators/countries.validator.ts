import type { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

import { COUNTRIES } from '../../shared/enum/country';

export const createCountryValidator = (): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const country = control.value;

    if (!country) {
      return null;
    }

    return COUNTRIES.includes(country) ? null : { invalidCountry: true };
  };
};
