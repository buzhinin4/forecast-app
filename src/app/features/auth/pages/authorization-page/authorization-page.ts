import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@app/core/services/auth-service';
import { AuthField } from '@app/shared/models/auth-field.type';
import { AuthForm } from '@auth/components/auth-form/auth-form';
import { Router } from '@angular/router';
import { StoreService } from '@app/core/services/store-service';

@Component({
  selector: 'app-authorization-page',
  imports: [ReactiveFormsModule, AuthForm],
  templateUrl: './authorization-page.html',
})
export class AuthorizationPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private storeService = inject(StoreService);

  public isSignIn: boolean = true;
  public errorMsg: string = '';
  public fields: AuthField[] = [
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
      label: $localize`:@@passwordLabel:Password`,
      type: 'password',
      controlName: 'password',
      placeholder: $localize`:@@passwordPlaceholder:Enter a password`,
      validators: [Validators.required, Validators.minLength(6)],
      validationMessages: {
        required: $localize`:@@passwordRequired:Password is required`,
        minlength: $localize`:@@passwordMinLength:Password must be at least 6 characters`,
      },
    },
  ];

  public onSubmit(formData: any) {
    this.errorMsg = '';

    this.authService.authentication(formData.email, formData.password).subscribe({
      next: (result) => {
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
      'Incorrect login or password': $localize`:@@incorrectCredentials:Incorrect login or password`,
      'Ooops, try again later': $localize`:@@serverError:Server error, please try again later`,
    };

    this.errorMsg = errorMessages[result];
  }
}
