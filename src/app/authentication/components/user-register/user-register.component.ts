import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { catchError, of } from 'rxjs';
import { PasswordConfirmationValidatorService } from 'src/app/shared/custom-validators/password-confirmation-validator.service';
import { AuthenticationService } from 'src/app/shared/services/authentication.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-register',
  templateUrl: './user-register.component.html',
  styleUrl: './user-register.component.scss'
})
export class UserRegisterComponent {
  registerForm: any;
  errorMessage: string = '';
  showErrorMsg: boolean;
  userRoleList: any[] = [];

  constructor(
    private service: AuthenticationService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private passConfValidator: PasswordConfirmationValidatorService
  ) {}

  ngOnInit(): void {
    this.registerForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
      confirmPassword: new FormControl(''),
      userName: new FormControl('', Validators.required),
      role: new FormControl('', Validators.required),
    });

    this.registerForm.get('confirmPassword').setValidators([Validators.required,
      this.passConfValidator.validateConfirmPassword(this.registerForm.get('password'))]);

      this.getUserRoleList();
  }

  getUserRoleList() {
    this.service.getUserRoleList()
    .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        this.userRoleList  = result;
    });
  }

  onFormSubmit() {
    this.showErrorMsg = false;
    const formValues = this.registerForm.value;
    formValues.createdUser = localStorage.getItem('currentUser');
    this.service.registerUser(formValues)
    .subscribe({
      next: (_) => this.router.navigate(["/authentication/user-list"]),
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.message;
        this.showErrorMsg = true;
      }
    })
  }

  validateControl(controlName: string) {
    return this.registerForm.get(controlName).invalid && this.registerForm.get(controlName).touched;
  }

  hasError (controlName: string, errorName: string) {
    return this.registerForm.get(controlName).hasError(errorName)
  }

  showError(error: HttpErrorResponse) {
    this.spinner.hide();
    Swal.fire('User Registration', error.statusText.toString(), 'error');
  }
}
