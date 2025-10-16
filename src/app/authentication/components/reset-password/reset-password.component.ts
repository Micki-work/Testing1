import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { PasswordConfirmationValidatorService } from 'src/app/shared/custom-validators/password-confirmation-validator.service';
import { AuthenticationService } from 'src/app/shared/services/authentication.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {
  resetPasswordForm: any;
  errorMessage: string = '';
  showErrorMsg: boolean;
  showSuccessMsg: boolean;

  constructor(
    private service: AuthenticationService,
    private spinner: NgxSpinnerService,
    private passConfValidator: PasswordConfirmationValidatorService
  ) {}

  ngOnInit(): void {
    const currentUser = this.service.getCurrentUser();
    const email = currentUser.name;

    this.resetPasswordForm = new FormGroup({
      email: new FormControl(email, [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
      confirmPassword: new FormControl(''),
    });

    this.resetPasswordForm.get('confirmPassword').setValidators([Validators.required,
      this.passConfValidator.validateConfirmPassword(this.resetPasswordForm.get('password'))]);
  }

  onFormSubmit() {
    this.spinner.show();
    this.showErrorMsg = this.showSuccessMsg = false;
    const formValues = this.resetPasswordForm.value;
    this.service.resetPassword(formValues)
    .subscribe({
      next: (_) => this.showSuccessMsg = true,
      error: (err: HttpErrorResponse) => {
        this.showErrorMsg = true;
        this.errorMessage = err.message;
      }
    })
    this.spinner.hide();
  }

  validateControl(controlName: string) {
    return this.resetPasswordForm.get(controlName).invalid && this.resetPasswordForm.get(controlName).touched;
  }

  hasError (controlName: string, errorName: string) {
    return this.resetPasswordForm.get(controlName).hasError(errorName)
  }
}
