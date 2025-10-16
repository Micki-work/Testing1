import { GateOutComponent } from './components/gate-out/gate-out.component';
import { NgModule } from '@angular/core';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SimplebarAngularModule } from 'simplebar-angular';
import { NgbNavModule, NgbDropdownModule, NgbModalModule, NgbTooltipModule, NgbCollapseModule } from '@ng-bootstrap/ng-bootstrap';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FullCalendarModule } from '@fullcalendar/angular';
import { UIModule } from '../shared/ui/ui.module';
import { PagesRoutingModule } from './pages-routing.module';
import { DashboardsModule } from './dashboards/dashboards.module';
import { HttpClientModule } from '@angular/common/http';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { DROPZONE_CONFIG } from 'ngx-dropzone-wrapper';
import { DropzoneConfigInterface } from 'ngx-dropzone-wrapper';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { CheckBoxSelectionService, DropDownListAllModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { AggregateService, EditService, ExcelExportService, PageService, SortService, ToolbarService } from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxAllModule, TextBoxModule, UploaderModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { NgxSpinnerModule } from 'ngx-spinner';
import { LabourRegisterComponent } from './components/labour-register/labour-register.component';
import { LabourRegisterDetailComponent } from './components/labour-register-detail/labour-register-detail.component';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { LabourViewComponent } from './components/labour-view/labour-view.component';
import { GateInComponent } from './components/gate-in/gate-in.component';
import { WebcamModule } from 'ngx-webcam';
import { LaborgroupmasterComponent } from './components/laborgroupmaster/laborgroupmaster.component';
import { LaborgroupsComponent } from './components/laborgroups/laborgroups.component';
import { LocationComponent } from './components/location/location.component';

const DEFAULT_DROPZONE_CONFIG: DropzoneConfigInterface = {
  // Change this to your upload POST address:
  url: 'https://httpbin.org/post',
};

@NgModule({
  declarations:
  [
   LabourRegisterComponent,
   LabourRegisterDetailComponent,
   LaborgroupmasterComponent,
   LaborgroupsComponent,
   LabourViewComponent,
   LocationComponent,
   GateInComponent,
   GateOutComponent,

  ],
  imports: [
    CommonModule,
    NgSelectModule,
    FormsModule,
    NgbDropdownModule,
    NgbModalModule,
    UIModule,
    PagesRoutingModule,
    NgApexchartsModule,
    ReactiveFormsModule,
    DashboardsModule,
    HttpClientModule,
    FullCalendarModule,
    NgbNavModule,
    NgbTooltipModule,
    NgbCollapseModule,
    SimplebarAngularModule,
    DropzoneModule,NgSelectModule,
    FormsModule,
    NgbDropdownModule,
    NgbModalModule,
    UIModule,
    PagesRoutingModule,
    NgApexchartsModule,
    ReactiveFormsModule,
    DashboardsModule,
    HttpClientModule,
    FullCalendarModule,
    NgbNavModule,
    NgbTooltipModule,
    NgbCollapseModule,
    SimplebarAngularModule,
    DropzoneModule,
    FormsModule,
    ReactiveFormsModule,
    GridModule,
    DropDownListAllModule,
    NumericTextBoxAllModule,
    DatePickerModule,
    TextBoxModule,
    DialogModule,
    NgTemplateOutlet,
    MultiSelectModule,
    TimePickerModule,
    NgxSpinnerModule,
    CheckBoxModule,
    WebcamModule
  ],
  providers: [PageService, SortService, EditService, ToolbarService,ExcelExportService,AggregateService,CheckBoxSelectionService,
    {
      provide: DROPZONE_CONFIG,
      useValue: DEFAULT_DROPZONE_CONFIG
    }
  ]
})
export class PagesModule { }
