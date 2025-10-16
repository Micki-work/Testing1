import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthenticationService } from '../shared/services/authentication.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthResponseDto } from '../shared/interfaces/AuthResponseDto.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: any;
  errorMessage: string = '';
  showErrorMsg: boolean;
  returnUrl: string;
  whList:string[];

  constructor(
     private service: AuthenticationService,
     private router: Router,
     private route: ActivatedRoute,
     private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    });
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  onFormSubmit() {
    this.spinner.show();
    this.showErrorMsg = false;
    const formValues = this.loginForm.value;
    this.service.loginUser(formValues)
    .subscribe({
      next: (res:AuthResponseDto) => {
       localStorage.setItem("token", res.token);
       const name = this.service.getCurrentUser().name;
       const role = this.service.getCurrentUser().role;
       localStorage.setItem("currentUser", name);
       localStorage.setItem("currentRole", role);
       this.service.sendAuthStateChangeNotification(res.isAuthSuccessful);
       this.router.navigate([this.returnUrl]);
      this.spinner.hide();
    },
    error: (err: HttpErrorResponse) => {
      this.errorMessage = err.message;
      this.showErrorMsg = true;
      this.spinner.hide();
    }});
   }

  validateControl(controlName: string) {
    return this.loginForm.get(controlName).invalid && this.loginForm.get(controlName).touched;
  }

  hasError (controlName: string, errorName: string) {
    return this.loginForm.get(controlName).hasError(errorName)
  }
}
