import type { FormControl } from '@angular/forms';

export interface IUser {
  birthday: string;
  country: string;
  username: string;
}

export interface IUserForm {
  birthday: FormControl<string>;
  country: FormControl<string>;
  username: FormControl<string>;
}
