import { Browser } from '@syncfusion/ej2-base';
import { Component, ViewChild } from '@angular/core';
import { DialogEditEventArgs, EditSettingsModel, ExcelQueryCellInfoEventArgs, GridComponent, GridLine, PageSettingsModel, SaveEventArgs, ToolbarItem, ToolbarItems } from '@syncfusion/ej2-angular-grids';
import { LaborgroupsService } from './laborgroups.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { catchError, of } from 'rxjs';
import { Dialog } from '@syncfusion/ej2-angular-popups';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { HttpErrorResponse } from '@angular/common/http';
import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';

@Component({
  selector: 'app-laborgroups',
  templateUrl: './laborgroups.component.html',
  styleUrl: './laborgroups.component.scss'
})
export class LaborgroupsComponent {

  pageSettings: PageSettingsModel = { pageSize: 10 };
  editSettings: EditSettingsModel = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    mode: 'Dialog',
  };
  toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'ExcelExport', 'Search'];
  lines: GridLine = 'Both';
  LaborGroupsForm: any;
  submitClicked: boolean = false;

  @ViewChild('Grid') public grid: GridComponent;

  constructor(
    private service: LaborgroupsService,
    private spinner: NgxSpinnerService
  ) {}

  ngOnInit(): void {
    this.loadTableData();

  }

  loadTableData() {
    this.spinner.show();
    this.service
      .getLaborGroupsData()
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        this.grid.dataSource = result;
        this.spinner.hide();
      });
  }

  actionBegin(args: SaveEventArgs): void {
    if (args.requestType === 'beginEdit' || args.requestType === 'add') {
      this.submitClicked = false;
      this.LaborGroupsForm = this.createFormGroup(args.rowData);
    }
    if (args.requestType === 'save') {
      this.submitClicked = true;
      if (this.LaborGroupsForm.valid) {
        let formData = this.LaborGroupsForm.value;
        if (args.action === 'add') {
          formData.id = 0;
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
      const id = data[0].id;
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
  }

  createFormGroup(data: any): FormGroup {
    return new FormGroup({
      id: new FormControl(data.id),
      groupName: new FormControl(data.groupName, Validators.required),

    });
  }

  addRecord(formData: any) {
    this.spinner.show();
    this.service
      .createLaborGroups(formData)
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        this.loadTableData();

        if (result.status == true) {
          this.showSuccess(result.messageContent);
        } else {
          this.spinner.hide();
          Swal.fire('Labour Group', result.messageContent, 'error');
        }
      });
  }

  updateRecord(formData: any) {
    this.spinner.show();
    this.service
      .updateLaborGroupsData(formData)
      .subscribe({
        next: (result) => {
          this.spinner.hide();
          if (result && result.status === true) {
            this.showSuccess(result.messageContent);
            this.loadTableData();
          } else {
            Swal.fire('Labour Group', result?.messageContent || 'An unexpected error occurred.', 'error');
          }
        },
        error: (error: HttpErrorResponse) => {
          this.spinner.hide();
          this.showError(error);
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
          .deleteLaborGroupsData(id)
          .pipe(catchError((err) => of(this.showError(err))))
          .subscribe((result) => {
            if (result.status == true) {
              this.showSuccess(result.messageContent);
              this.loadTableData();
            } else {
              this.spinner.hide();
              Swal.fire('Labour Group', result.messageContent, 'error');
            }

          });
      } else if (response.dismiss === Swal.DismissReason.cancel) {
        Swal.close();
      }
    });
  }

  validateControl(controlName: string) {
    const control = this.LaborGroupsForm.get(controlName);
    return (
      (control.invalid && (control.dirty || control.touched)) ||
      (control.invalid && this.submitClicked)
    );
  }

  showSuccess(msg: string) {
    this.spinner.hide();
    Swal.fire('Labour Group', msg, 'success');
  }

  showError(error: HttpErrorResponse) {
    this.spinner.hide();
    Swal.fire('Labour Group', error.toString(), 'error');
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
