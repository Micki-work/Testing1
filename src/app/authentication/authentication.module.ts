import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserRegisterComponent } from './components/user-register/user-register.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbDropdownModule, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { HttpClientModule } from '@angular/common/http';
import { FullCalendarModule } from '@fullcalendar/angular';
import { AggregateService, EditService, ExcelExportService, GridModule, PageService, SortService, ToolbarService} from '@syncfusion/ej2-angular-grids';
import { CheckBoxSelectionService, DropDownListAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxAllModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { NgxSpinnerModule } from 'ngx-spinner';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { AuthenticationRoutingModule } from './authentication-routing.module';


@NgModule({
  declarations: [
    UserListComponent,
    UserRegisterComponent,
    ResetPasswordComponent,
  ],
  imports: [
    CommonModule,
    AuthenticationRoutingModule,
    NgSelectModule,
    NgbDropdownModule,
    NgbModalModule,
    ReactiveFormsModule,
    HttpClientModule,
    FullCalendarModule,
    FormsModule,
    GridModule,
    DropDownListAllModule,
    NumericTextBoxAllModule,
    DatePickerModule,
    TextBoxModule,
    DialogModule,
    NgxSpinnerModule,
    CheckBoxModule
  ],
  providers: [PageService, SortService, EditService, ToolbarService,ExcelExportService,AggregateService,CheckBoxSelectionService]
})
export class AuthenticationModule { }
