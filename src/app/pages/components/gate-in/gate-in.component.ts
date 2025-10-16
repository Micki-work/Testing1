import { Component, ViewChild } from '@angular/core';
import { DialogEditEventArgs, EditSettingsModel, ExcelQueryCellInfoEventArgs, GridComponent, GridLine, PageSettingsModel, SaveEventArgs } from '@syncfusion/ej2-angular-grids';
import { GateInService } from './gate-in.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import Swal from 'sweetalert2';
import { HttpErrorResponse } from '@angular/common/http';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Dialog } from '@syncfusion/ej2-angular-popups';
import { Browser } from '@syncfusion/ej2-base';
import * as moment from 'moment';
import { addDays } from '@fullcalendar/core/internal';
import { Location } from '@angular/common';

@Component({
  selector: 'app-gate-in',
  templateUrl: './gate-in.component.html',
  styleUrl: './gate-in.component.scss'
})
export class GateInComponent {
  pageSettings: PageSettingsModel = { pageSize: 10 };
  editSettings: EditSettingsModel = { allowEditing: false, allowAdding: true, allowDeleting: true, mode: 'Dialog' };
  toolbar: any[] = ['Add','Delete','ExcelExport','Search'];
  lines: GridLine = 'Both';
  optionForm: any;
  gateInForm: any;
  locationList: any[] = [];
  location: any = 'All';

  submitClicked: boolean = false;
  public data: Object[];
  endDate : Date = new Date();
  startDate : Date = addDays(this.endDate,-7);
  formatfilter:string='dd-MMM-yyyy';
  today : Date = new Date();

  @ViewChild('Grid') public grid: GridComponent;

  constructor(
    private service: GateInService,
    private spinner: NgxSpinnerService,
    private router: Router,
  ) {}

  ngOnInit(){
    this.optionForm = new FormGroup({
      fromDate: new FormControl(this.today,Validators.required),
      toDate: new FormControl(this.today,Validators.required),
      location: new FormControl(this.location, Validators.required)
    });
    this.getLocationList();
    this.loadTableData();
  }

  loadTableData() {
    this.spinner.show();
    const formData = this.optionForm.value;
    const fromDate = moment(formData.fromDate).format('MM/DD/YYYY');
    const toDate =  moment(formData.toDate).format('MM/DD/YYYY');
    const location = formData.location;

     this.service.getGateInList(fromDate,toDate,location)
     .pipe(catchError((err) => of(this.showError(err))))
       .subscribe((result) => {
         this.grid.dataSource= result;
         this.spinner.hide();
     });
  }

  actionBegin(args: SaveEventArgs): void {
    if (args.requestType === 'add') {
        this.submitClicked = false;
        this.gateInForm = this.createFormGroup(args.rowData);
    }
    else if(args.requestType === 'beginEdit') {
      this.submitClicked = false;
      this.gateInForm = this.createFormGroup(args.rowData);
  }
    if (args.requestType === 'save') {
        this.submitClicked = true;
        if (this.gateInForm.valid) {
            let formData = this.gateInForm.value;
            formData.createdUser = localStorage.getItem('currentUser');
            if (args.action === 'add') {
              this.addGateIn(formData);
            }
        } else {
            args.cancel = true;
        }
    }

    if (args.requestType === 'delete') {
      args.cancel = true;
      const data = args.data as any[];
      const id = data[0].id;
      this.deleteGateIn(id);
    }
  }

  actionComplete(args: DialogEditEventArgs): void {
    if ((args.requestType === 'beginEdit' || args.requestType === 'add')) {
      if(args.requestType === 'add'){
        args!.dialog!.header="New Gate In" ;
        }
        else{
          args!.dialog!.header="Edit Gate In" ;
        }
        if (Browser.isDevice) {
            args!.dialog!.height = window.innerHeight - 90 + 'px';
            (<Dialog>args.dialog).dataBind();
        }
    }
  }

  createFormGroup(data: any): FormGroup {
    return new FormGroup({
      id: new FormControl(data.id),
      labourID: new FormControl(data.labourID,Validators.required),
      mName: new FormControl(data.mName),
      name: new FormControl(data.name,Validators.required),
      nrc: new FormControl(data.nrc),
      gender: new FormControl(data.gender),
      phone: new FormControl(data.phone),
      labor_Group: new FormControl(data.labor_Group),
      address: new FormControl(data.address),
      location: new FormControl(data.location),
      remark:new FormControl(data.remark),
    });
  }

  addGateIn(formData: any) {
    this.spinner.show();
    formData.id=0;
    this.service
      .createGateIn(formData)
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        if (result.status == true) {
          this.spinner.hide();
          Swal.fire('Gate In', result.messageContent, 'success');
          this.loadTableData();
          // console.log('Labors Gate In error');
        } else {
          this.spinner.hide();
          Swal.fire('Gate In', result.messageContent, 'error');
        }
      });
  }

  deleteGateIn(id: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this data!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DD6B55',
      cancelButtonText: 'No, keep it',
      confirmButtonText: 'Yes, I am sure!',
    }).then((response: any) => {
      if (response.value) {
        this.spinner.show();
        this.service
          .deleteGateIn(id)
          .pipe(catchError((err) => of(this.showError(err))))
          .subscribe((result) => {
            if (result.status == true) {
              this.showSuccess(result.messageContent);
              this.loadTableData();
            } else {
              this.spinner.hide();
              Swal.fire('Gate In', result.messageContent, 'error');
            }
          });
      } else if (response.dismiss === Swal.DismissReason.cancel) {
        Swal.close();
      }
    });
  }

  onLaborChange(id: string) {
    console.log(id)
    if(id!=undefined){
      this.spinner.show();
      if(id.length==7){
        this.service.getLabourById(id)
        .pipe(catchError((err) => of(this.showError(err))))
          .subscribe((result) => {
           this.gateInForm.controls['labourID'].setValue(result.labourID);
           this.gateInForm.controls['mName'].setValue(result.mName);
           this.gateInForm.controls['name'].setValue(result.name);
           this.gateInForm.controls['nrc'].setValue(result.nrc);
           this.gateInForm.controls['gender'].setValue(result.gender);
           this.gateInForm.controls['phone'].setValue(result.phone);
           this.gateInForm.controls['labor_Group'].setValue(result.labor_Group);
           this.gateInForm.controls['address'].setValue(result.address);
           this.gateInForm.controls['location'].setValue(result.location);
        });
      }
     this.spinner.hide();
    }
  }

  getLocationList() {
    this.service.getLocationList()
    .pipe(catchError((err) => of(this.showError(err))))
    .subscribe((result) => {
        this.locationList = result;
        this.locationList.unshift({"locationCode": "All", "description": "All"});
        console.log("Location List:", this.locationList);
    });
  }

  validateControl(controlName: string) {
    const control = this.gateInForm.get(controlName);
    return (control.invalid && (control.dirty || control.touched)) || (control.invalid && this.submitClicked);
  }

  showSuccess(msg: string) {
    this.spinner.hide();
    Swal.fire('Gate In', msg, 'success');
  }

  showError(error: HttpErrorResponse) {
    this.spinner.hide();
    Swal.fire('Gate In', error.statusText, 'error');
  }

  toolbarClick(args: ClickEventArgs): void {
    if(args.item.text === 'Excel Export'){
      this.grid.excelExport();
    }
  }

  exportQueryCellInfo(args: ExcelQueryCellInfoEventArgs ): void {
    if (args.column.headerText === '') {
      args.hyperLink = {
          target:  (args as any).data,
          displayText: (args as any).data
      };
    }
  }

}
