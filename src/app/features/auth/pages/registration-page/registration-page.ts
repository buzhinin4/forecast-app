import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { AuthService } from '@app/core/services/auth-service';
import { AuthField } from '@app/shared/models/auth-field.type';
import { AuthForm } from '@auth/components/auth-form/auth-form';
import { Router } from '@angular/router';
import { StoreService } from '@app/core/services/store-service';

@Component({
  selector: 'app-registration-page',
  imports: [ReactiveFormsModule, AuthForm],
  templateUrl: './registration-page.html',
})
export class RegistrationPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private storeService = inject(StoreService);

  public isSignIn: boolean = false;
  public errorMsg: string = '';

  public samePasswordsValidator: ValidatorFn = (
    control: AbstractControl,
  ): ValidationErrors | null => {
    const formGroup = control as FormGroup;
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('confirmPassword')?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  };

  public fields: AuthField[] = [
    {
      id: 'name',
      label: $localize`:@@nameLabel:Name`,
      type: 'text',
      controlName: 'name',
      placeholder: $localize`:@@namePlaceholder:Enter your name`,
      validators: [Validators.required],
      validationMessages: {
        required: $localize`:@@nameRequired:Name is required`,
      },
    },
    {
      id: 'email',
      label: $localize`:@@emailLabel:Email`,
      type: 'email',
      controlName: 'email',
      placeholder: $localize`:@@emailPlaceholder:Enter your email`,
      validators: [Validators.required, Validators.email],
      validationMessages: {
        required: $localize`:@@emailRequired:Email is required`,
        email: $localize`:@@emailInvalid:Please enter a valid email address`,
      },
    },
    {
      id: 'password',
      label: $localize`:@@newPasswordLabel:Password`,
      type: 'password',
      controlName: 'password',
      placeholder: $localize`:@@newPasswordPlaceholder:Create a password`,
      validators: [Validators.required, Validators.minLength(6)],
      validationMessages: {
        required: $localize`:@@passwordRequired:Password is required`,
        minlength: $localize`:@@passwordMinLength:Password must be at least 6 characters`,
      },
    },
    {
      id: 'confirmPassword',
      label: $localize`:@@confirmPasswordLabel:Confirm Password`,
      type: 'password',
      controlName: 'confirmPassword',
      placeholder: $localize`:@@confirmPasswordPlaceholder:Confirm your password`,
      validators: [Validators.required, this.samePasswordsValidator],
      validationMessages: {
        required: $localize`:@@confirmPasswordRequired:Please confirm your password`,
        passwordMismatch: $localize`:@@passwordMismatch:Passwords do not match`,
      },
    },
  ];

  public onSubmit(formData: any): void {
    this.errorMsg = '';

    const { confirmPassword, ...registrationData } = formData;

    this.authService
      .registration(registrationData.email, registrationData.password, registrationData.name)
      .subscribe({
        next: (result) => {
          console.log(result);

          if (result.success) {
            const defaultCity = this.storeService.defaultCity();
            if (defaultCity != '') {
              const { lat, lng, city, country } = defaultCity;
              this.router.navigate([`/city/detail/${lat}/${lng}/${city}/${country}`]);
            } else {
              this.router.navigate(['/dashboard']);
            }
          } else {
            this.setErrorMessage(result.message);
          }
        },
        error: (error) => {
          console.log(error.error);
          this.setErrorMessage(error.message);
        },
      });
  }

  private setErrorMessage(result: string): void {
    const errorMessages: { [key: string]: string } = {
      'User with this login already exists': $localize`:@@userExist:User with this login already exists`,
      'Ooops, try again later': $localize`:@@serverError:Server error, please try again later`,
    };

    this.errorMsg = errorMessages[result];
    console.log(this.errorMsg);
  }
}
