import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DefaultComponent } from './dashboards/default/default.component';
import { LabourRegisterComponent } from './components/labour-register/labour-register.component';
import { LabourRegisterDetailComponent } from './components/labour-register-detail/labour-register-detail.component';
import { LabourViewComponent } from './components/labour-view/labour-view.component';
import { GateInComponent } from './components/gate-in/gate-in.component';
import { GateOutComponent } from './components/gate-out/gate-out.component';

import { LaborgroupmasterComponent } from './components/laborgroupmaster/laborgroupmaster.component';
import { LaborgroupsComponent } from './components/laborgroups/laborgroups.component';
import { LocationComponent } from './components/location/location.component';

const routes: Routes = [
  { path: '', component: DefaultComponent },
  { path: 'labour-register', component: LabourRegisterComponent },
  {path:'laborgroup-master',component:LaborgroupmasterComponent},
  {path:'labor-groups',component:LaborgroupsComponent},
  {path:'location',component:LocationComponent},
  { path: 'labour-register-detail', component: LabourRegisterDetailComponent },
  { path: 'labour-view', component: LabourViewComponent },
  { path: 'gate-in', component: GateInComponent },
  { path: 'gate-out', component: GateOutComponent },
  {path: 'authentication', loadChildren: () =>
     import('../authentication/authentication.module').then((m) => m.AuthenticationModule)},

 ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
