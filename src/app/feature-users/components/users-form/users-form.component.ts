import { DatePipe, JsonPipe } from '@angular/common';
import type { OnInit, Signal, WritableSignal } from '@angular/core';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import type { AsyncValidatorFn, FormArray, FormGroup } from '@angular/forms';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import type { Subscription } from 'rxjs';
import { combineLatest, filter, map, switchMap, tap, timer } from 'rxjs';

import type { IUser, IUserForm } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { createBirthdayValidator } from '../../validators/birthday.validator';
import { createCountryValidator } from '../../validators/countries.validator';
import { UserExistsValidator } from '../../validators/user-exists.validator';
import { UserCardComponent } from '../user-card/user-card.component';

@Component({
  selector: 'app-users-form',
  standalone: true,
  templateUrl: './users-form.component.html',
  styleUrl: './users-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [JsonPipe, ReactiveFormsModule, UserCardComponent, DatePipe],
})
export class UsersFormComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly userExistsValidator = inject(UserExistsValidator);
  private readonly userApiService = inject(UserService);

  protected readonly usersForm: FormArray<FormGroup<IUserForm>> = this.fb.array<FormGroup<IUserForm>>([]);
  protected readonly maxUsersNumber: number = 10;

  private timerSubscription?: Subscription;
  private readonly CANCEL_INTERVAL_SEC = 5;
  private readonly MS_IN_SECOND = 1000;

  private readonly userValidator: AsyncValidatorFn = this.userExistsValidator.createValidator();

  protected readonly showCancelButton: WritableSignal<boolean> = signal(false);

  protected readonly untilSubmitTime: WritableSignal<number | undefined> = signal(undefined);

  protected readonly invalidForms: Signal<number> = toSignal(
    combineLatest([this.usersForm.statusChanges, this.usersForm.valueChanges]).pipe(
      map(() => {
        return this.usersForm.controls.filter((control) => {
          return control.status == 'INVALID' || control.status === 'PENDING';
        }).length;
      }),
    ),
    {
      initialValue: 0,
    },
  );

  ngOnInit(): void {
    this.addUserForm();
  }

  protected onAddUser(): void {
    if (this.isSubmitting() || this.usersForm.length >= this.maxUsersNumber) {
      return;
    }

    this.addUserForm();
  }

  protected onRemoveUser(index: number): void {
    if (this.isSubmitting() || this.usersForm.length <= 1) {
      return;
    }

    this.usersForm.removeAt(index);
  }

  protected onSubmit(): void {
    // @see https://itnext.io/valid-and-invalid-in-angular-forms-61cfa3f2a0cd
    if (!this.usersForm.valid) {
      return;
    }

    this.usersForm.disable();
    this.showCancelButton.set(true);

    this.submit(this.usersForm.getRawValue());
  }

  protected onCancel(): void {
    this.enableForm();
  }

  private isSubmitting(): boolean {
    return this.showCancelButton();
  }

  private addUserForm(): void {
    const userForm = this.fb.group<IUserForm>(
      {
        birthday: this.fb.control('', {
          validators: [Validators.required, createBirthdayValidator()],
        }),
        country: this.fb.control('', {
          validators: [Validators.required, createCountryValidator()],
        }),
        username: this.fb.control('', {
          asyncValidators: [this.userValidator],
          validators: [Validators.required],
        }),
      },
      {
        updateOn: 'change',
      },
    );

    this.usersForm.push(userForm);
  }

  private submit(data: IUser[]): void {
    this.timerSubscription = timer(this.CANCEL_INTERVAL_SEC, this.MS_IN_SECOND)
      .pipe(
        tap((seconds) => {
          const msLeft = (this.CANCEL_INTERVAL_SEC - seconds) * this.MS_IN_SECOND;

          this.untilSubmitTime.set(msLeft);
        }),
        filter((seconds) => seconds === this.CANCEL_INTERVAL_SEC),
        switchMap(() => this.userApiService.addUsers$(data)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        /**
         * NOTE: Make sure that redundant API requests are not triggered for removed form groups.
         * Reset first, enable after
         */
        this.resetForm();
        this.enableForm();
      });
  }

  private destroyTimer(): void {
    if (!this.timerSubscription) {
      return;
    }

    this.timerSubscription.unsubscribe();
    this.timerSubscription = undefined;
  }

  private enableForm(): void {
    this.destroyTimer();

    this.untilSubmitTime.set(undefined);
    this.showCancelButton.set(false);

    this.usersForm.enable();
  }

  private resetForm(): void {
    this.usersForm.clear();
    this.addUserForm();
    this.usersForm.reset();
  }
}
