import { formatDate } from '@angular/common';
import type { InputSignal } from '@angular/core';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

import type { Country } from '../../../shared/enum/country';
import { COUNTRIES } from '../../../shared/enum/country';
import { InputValidationDirective } from '../../directives/input-validation.directive';
import type { IUserForm } from '../../models/user.model';

@Component({
  selector: 'app-user-card',
  standalone: true,
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, InputValidationDirective],
})
export class UserCardComponent {
  readonly form: InputSignal<FormGroup<IUserForm>> = input.required();

  protected readonly countries: readonly Country[] = COUNTRIES;
  protected readonly maxBirthday: string = formatDate(new Date(), 'yyyy-MM-dd', 'en-US');
}
