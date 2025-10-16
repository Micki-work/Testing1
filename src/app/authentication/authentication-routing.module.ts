import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserRegisterComponent } from './components/user-register/user-register.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';

const routes: Routes = [  {
  path: '',
  children: [
    { path: 'user-list', component: UserListComponent},
    { path: 'user-register', component: UserRegisterComponent},
    { path: 'reset-password', component: ResetPasswordComponent},
  ],
 },
];

@NgModule({
imports: [RouterModule.forChild(routes)],
exports: [RouterModule]
})
export class AuthenticationRoutingModule { }
