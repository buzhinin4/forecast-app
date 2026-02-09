import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@app/core/services/auth-service';
import { AuthField } from '@app/shared/models/auth-field.type';
import { mockUsers } from '@mock-data/auth-data';
import { StoreService } from '@app/core/services/store-service';
import { AddTrim } from '@app/shared/directives/add-trim';

@Component({
  selector: 'app-auth-form',
  imports: [ReactiveFormsModule, RouterLink, AddTrim],
  templateUrl: './auth-form.html',
  styleUrl: './auth-form.scss',
})
export class AuthForm {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private storeService = inject(StoreService);

  @Input() isSignIn: boolean = true;
  @Input() fields: AuthField[] = [];
  @Input() errorMsg: string = '';

  @Output() formSubmit = new EventEmitter<any>();

  form!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    const formConfig: { [key: string]: any[] } = {};

    this.fields.forEach((field) => {
      formConfig[field.controlName] = ['', field.validators || []];
    });

    this.form = this.fb.group(formConfig);
  }

  private markAllAsTouched(): void {
    Object.values(this.form.controls).forEach((control) => {
      control.markAsTouched();
    });
  }

  public getFieldControl(field: AuthField): AbstractControl | null {
    return this.form.get(field.controlName);
  }

  public getFieldErrors(field: AuthField): string[] {
    const control = this.getFieldControl(field);
    if (!control || !control.errors || !control.touched) {
      return [];
    }

    const errors: string[] = [];

    const errorMessages = field.validationMessages;

    Object.keys(control.errors).forEach((errorKey) => {
      errors.push(errorMessages[errorKey]);
    });

    return errors;
  }

  public onSubmit(): void {
    if (this.form.invalid) {
      this.markAllAsTouched();
      return;
    }

    this.formSubmit.emit(this.form.value);
  }

  public authWithGoogle() {
    this.authService.authentication(mockUsers[1].email, mockUsers[1].password).subscribe({
      next: (result) => {
        const defaultCity = this.storeService.defaultCity();
        if (defaultCity != '') {
          const { lat, lng, city, country } = defaultCity;
          this.router.navigate([`/city/detail/${lat}/${lng}/${city}/${country}`]);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (error) => {
        console.log(error.error);
      },
    });
  }
}
