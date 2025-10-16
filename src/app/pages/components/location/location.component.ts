import { Browser } from '@syncfusion/ej2-base';
import { catchError, of } from 'rxjs';
import { Component, ViewChild } from '@angular/core';
import { DialogEditEventArgs, EditSettingsModel, ExcelQueryCellInfoEventArgs, GridComponent, GridLine, PageSettingsModel, SaveEventArgs, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { LocationService } from './location.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Dialog } from '@syncfusion/ej2-angular-popups';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { HttpErrorResponse } from '@angular/common/http';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrl: './location.component.scss'
})
export class LocationComponent {

  pageSettings: PageSettingsModel = { pageSize: 10 };
  editSettings: EditSettingsModel = {
    allowEditing: false,
    allowAdding: false,
    allowDeleting: false,
    mode: 'Dialog',
  };
  toolbar: ToolbarItems[] = ['ExcelExport', 'Search'];
  LocationForm: any;
  submitClicked: boolean = false;
  lines: GridLine = 'Both';

  @ViewChild('Grid') public grid: GridComponent;

  constructor(
    private service: LocationService,
    private spinner: NgxSpinnerService
  ) {}

  ngOnInit(): void {
    this.loadTableData();
  }

  loadTableData() {
    this.spinner.show();
    this.service
      .getLocation()
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        this.grid.dataSource = result;
        this.spinner.hide();
      });
  }

  actionBegin(args: SaveEventArgs): void {
    if (args.requestType === 'beginEdit' || args.requestType === 'add') {
      this.submitClicked = false;
      this.LocationForm = this.createFormGroup(args.rowData);
    }
    if (args.requestType === 'save') {
      this.submitClicked = true;
      if (this.LocationForm.valid) {
        let formData = this.LocationForm.value;
        if (args.action === 'add') {
          formData.createdUser = localStorage.getItem('currentUser');
          this.addRecord(formData);
        } else {
          formData.updatedUser = localStorage.getItem('currentUser');
          this.updateRecord(formData);
        }
      } else {
        args.cancel = true;
      }
    }

    if (args.requestType === 'delete') {
      args.cancel = true;
      const data = args.data as any[];
      const id = data[0].locationCode;
      this.deleteRecord(id);
    }
  }

  actionComplete(args: DialogEditEventArgs): void {
    if (args.requestType === 'beginEdit' || args.requestType === 'add') {
      if (Browser.isDevice) {
        args!.dialog!.height = window.innerHeight - 90 + 'px';
        (<Dialog>args.dialog).dataBind();
      }
    }

    if (args.requestType === 'beginEdit') {
      (args.form.elements.namedItem('description') as HTMLInputElement).focus();
    }
  }

  createFormGroup(data: any): FormGroup {
    return new FormGroup({
      locationCode: new FormControl(data.locationCode, Validators.required),
      description: new FormControl(data.description, Validators.required),
    });
  }

  addRecord(formData: any) {
    this.spinner.show();
    this.service
      .createLocation(formData)
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        this.loadTableData();
        if (result.status == true) {
          this.showSuccess(result.messageContent);
        } else {
          this.spinner.hide();
          Swal.fire('Location', result.messageContent, 'error');
        }
      });
  }

  updateRecord(formData: any) {
    this.spinner.show();
    this.service
      .updateLocation(formData)
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        if (result.status == true) {
          this.showSuccess(result.messageContent);
          this.loadTableData();
        } else {
          this.spinner.hide();
          Swal.fire('Location', result.messageContent, 'error');
        }
      });
  }

  deleteRecord(id: any) {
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
          .deleteLocation(id)
          .pipe(catchError((err) => of(this.showError(err))))
          .subscribe((result) => {
            if (result.status == true) {
              this.showSuccess(result.messageContent);
              this.loadTableData();
            } else {
              this.spinner.hide();
              Swal.fire('Location', result.messageContent, 'error');
            }
          });
      } else if (response.dismiss === Swal.DismissReason.cancel) {
        Swal.close();
      }
    });
  }

  validateControl(controlName: string) {
    const control = this.LocationForm.get(controlName);
    return (
      (control.invalid && (control.dirty || control.touched)) ||
      (control.invalid && this.submitClicked)
    );
  }

  showError(error: HttpErrorResponse) {
    this.spinner.hide();
    Swal.fire('Location', error.statusText.toString(), 'error');
  }

  showSuccess(msg: string) {
    this.spinner.hide();
    Swal.fire('Location', msg, 'success');
  }

  toolbarClick(args: ClickEventArgs): void {
    if (args.item.text === 'Excel Export') {
      this.grid.excelExport();
    }
  }

  exportQueryCellInfo(args: ExcelQueryCellInfoEventArgs): void {
    if (args.column.headerText === '') {
      args.hyperLink = {
        target: (args as any).data,
        displayText: (args as any).data,
      };
    }
  }

}
