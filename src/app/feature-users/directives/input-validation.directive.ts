import type { ChangeDetectorRef, DestroyRef, ElementRef, InputSignal, OnInit, Renderer2 } from '@angular/core';
import { Directive, HostBinding, HostListener, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { NgControl } from '@angular/forms';
import { combineLatest } from 'rxjs';

@Directive({
  selector: '[appInputValidation]',
  standalone: true,
})
export class InputValidationDirective implements OnInit {
  protected readonly fieldName: InputSignal<string> = input.required({
    alias: 'appInputValidation',
  });

  private isInvalid = false;
  private isValid = false;
  private readonly errorClassName = 'invalid-feedback';

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private readonly formControl: NgControl,
    private readonly renderer: Renderer2,
    private readonly el: ElementRef,
    private readonly destroyRef: DestroyRef,
  ) {}

  @HostBinding('class.is-invalid') protected get ngInvalid(): boolean {
    return this.isInvalid;
  }

  @HostBinding('class.is-valid') protected get ngValid(): boolean {
    return this.isValid;
  }

  ngOnInit(): void {
    const control = this.formControl.control;

    if (control) {
      combineLatest([control.statusChanges, control.valueChanges])
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.syncValidation();
        });
    }
  }

  @HostListener('blur') protected onBlur(): void {
    this.syncValidation();
  }

  private syncValidation(): void {
    const control = this.formControl.control;

    if (!control) {
      return;
    }

    this.isInvalid = control.touched && control.status === 'INVALID';
    this.isValid = control.touched && control.status === 'VALID';

    this.syncErrorMessage();
    this.cdr.markForCheck();
  }

  private syncErrorMessage(): void {
    const control = this.formControl.control;

    if (!control) {
      return;
    }

    const parentEl = this.el.nativeElement.parentElement;
    const existingErrorEl = parentEl.querySelector(`.${this.errorClassName}`);

    if (existingErrorEl) {
      this.renderer.removeChild(parentEl, existingErrorEl);
    }

    if (!control.invalid) {
      return;
    }

    const errorText = this.renderer.createText(`Please provide a correct ${this.fieldName()}`);
    const errorEl = this.renderer.createElement('div');

    this.renderer.addClass(errorEl, this.errorClassName);
    this.renderer.setStyle(errorEl, 'position', 'absolute');
    this.renderer.setStyle(errorEl, 'font-size', '12px');
    this.renderer.appendChild(errorEl, errorText);
    this.renderer.appendChild(parentEl, errorEl);
  }
}
