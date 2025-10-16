import { ClickEventArgs } from '@syncfusion/ej2-angular-navigations';
import { Component, ViewChild } from "@angular/core";
import { EditSettingsModel, ExcelQueryCellInfoEventArgs, GridComponent, GridLine, headerCellInfo, PageSettingsModel, SaveEventArgs } from "@syncfusion/ej2-angular-grids";
import { LabourRegisterService } from "./labour-register.service";
import { NgxSpinnerService } from "ngx-spinner";
import { Router } from "@angular/router";
import { catchError, of } from "rxjs";
import { HttpErrorResponse } from '@angular/common/http';
import Swal from 'sweetalert2';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import * as JsBarcode from 'jsbarcode';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'app-labour-register',
  templateUrl: './labour-register.component.html',
  styleUrl: './labour-register.component.scss'
})

export class LabourRegisterComponent {
  pageSettings: PageSettingsModel = { pageSize: 8 };
  editSettings: EditSettingsModel = { allowEditing: false, allowAdding: false, allowDeleting: true, mode: 'Dialog' };
  toolbar: any[] = [{ text: "Add", tooltipText: "Add", prefixIcon: "uil-plus-circle", id: "add" },
    { text: "Edit", tooltipText: "Edit", prefixIcon: "e-edit", id: "edit" },
    { text: "Print", tooltipText: "Print", prefixIcon: "e-print", id: "print" },
    'Delete','ExcelExport','Search'];
  lines: GridLine = 'Both';

  submitClicked: boolean = false;
  public data: Object[];
  @ViewChild('Grid') public grid: GridComponent;
  constructor(
    private service: LabourRegisterService,
    private spinner: NgxSpinnerService,
    private router: Router
  ) {}

  ngOnInit(){
    this.loadTableData();
  }
  loadTableData() {
    this.spinner.show();
    this.service.getLabourList()
    .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
      this.grid.dataSource  = result;
      this.spinner.hide();
    });
  }

  actionBegin(args: SaveEventArgs): void {
    if (args.requestType === 'delete') {
      args.cancel = true;
      const data = args.data as any[];
      const id = data[0].labourID;
      this.deleteLabour(id);
    }
  }

  deleteLabour(id: any) {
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
          .deleteLabour(id)
          .pipe(catchError((err) => of(this.showError(err))))
          .subscribe((result) => {
            if (result.status == true) {
              this.showSuccess(result.messageContent);
              this.loadTableData();
            } else {
              this.spinner.hide();
              Swal.fire('Labour', result.messageContent, 'error');
            }
          });
      } else if (response.dismiss === Swal.DismissReason.cancel) {
        Swal.close();
      }
    });
  }

  showSuccess(msg: string) {
    this.spinner.hide();
    Swal.fire('Labour', msg, 'success');
  }

  showError(error: HttpErrorResponse) {
    this.spinner.hide();
    Swal.fire('Labour', error.statusText, 'error');
  }

  async toolbarClick(args: ClickEventArgs): Promise<void> {
    if (args.item.text === 'Excel Export') {
      this.grid.excelExport();
    }
    else if (args.item.id === 'add') {
      this.router.navigate(["/labour-register-detail"], { queryParams: { id: null }, skipLocationChange: true });
    }
    else if (args.item.id === 'print' || args.item.id === 'edit') {
      let selectedRecords: any[] = this.grid.getSelectedRecords();
      if (selectedRecords.length === 0) {
        Swal.fire('Labour', "Please select one row!", 'warning');
        return; // Exit if no records are selected
      }
      const id: string = selectedRecords[0].labourID;
      if (args.item.id === 'print') {
        this.spinner.show();
        const laborCardRows = [];
        // Organize cards in rows of 2
        for (let i = 0; i < selectedRecords.length; i += 2) {
          const row = [];
          // Handle pairs of records
          for (let j = 0; j < 2; j++) {
            if (selectedRecords[i + j]) { // Check if the record exists
              const record = selectedRecords[i + j];
              // Fetch the image URL if the photo exists
              if (record.photo != null) {
                try {
                  const url: string = await this.getImageByName(record.photo);
                  record.photo = await this.convertImageToBase64(url);
                } catch (error) {
                  console.error('Error processing photo:', error);
                  record.photo = null; // Fallback if there's an error
                }
              }
              // Fetch the logo image
              try {
                record.logo = await this.convertImageToBase64('assets/images/logo4.png');
              } catch (error) {
                console.error('Error processing logo:', error);
                record.logo = null; // Fallback if there's an error
              }
              // Create an SVG element for barcode generation
              const svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");

            // Generate the barcode in the SVG element
            JsBarcode(svgElement, record.labourID, {
              format: 'CODE128',
              width: 1,
              height: 30,
              displayValue: true,
              fontSize: 12,
            });
          // Convert the SVG element to an XML string
          const barcodeSvg = new XMLSerializer().serializeToString(svgElement);
          row.push({
            labourID: record.labourID,
            name: record.name,
            labor_Group: record.labor_Group,
            subGroup: record.subGroup,
            photo: record.photo,
            logo: record.logo,
            img: barcodeSvg,  // Barcode as SVG string
          });
        }
      }
          // Push the row into laborCardRows if not empty
          if (row.length > 0) {
            laborCardRows.push(row);
          }
        }
        // Define the content for the PDF
        let i=0;
        const content = laborCardRows.map((row) => {
          return {
            columns: row.map(card => ({
              width: '50%',
              stack: [
                {
                  columns: [
                        { text: 'Labor Card', style: 'header', alignment: 'left',margin: [5, 0, 0, 0] },
                        {
                          image: card.logo,
                          width: 35,
                          height: 20,
                          alignment: 'right',
                          margin: [0, 0, 20, 0],
                        },
                  ]
                },
                {
                  columns: [
                    {
                      image: card?.photo,
                      width: 63,
                      height: 65,
                      alignment: 'left',
                      margin: [0, 0, 0, 2]
                    }
                  ]
                },
                { text: `ID : ${card.labourID}`, alignment: 'left',fontSize: 12},
                { text: `Name : ${card.name}`, alignment: 'left',fontSize: 12},
                { text: `Group : ${card?.labor_Group || ''}`, alignment: 'left',fontSize: 12},
                { text:`Sub-G : ${card?.subGroup||''}`, alignment: 'left',fontSize: 12},
                { svg:card.img,id:'barcode'+i, alignment: 'right',margin: [0, 0, 30, 45]},
              ]
            }))
          };
          i++;
        }
     );
        // PDF document definition
        const documentDefinition = {
          pageSize: 'A5',
          pageOrientation: 'portrait',
          content: [
            ...content
          ],
          styles: {
            header: {
              fontSize: 14,
              bold: true,
              margin: [0, 0, 0, 2]//ltrb
            },
          }
        };

        try {
          this.spinner.show(); // Show spinner before processing
          this.grid.clearSelection();
          this.grid.refresh();
          pdfMake.createPdf(documentDefinition).open(); // Directly open the PDF
        } catch (err) {
          console.error('Error creating PDF:', err);
        } finally {
          this.spinner.hide(); // Ensure spinner is hidden after processing
        }
        this.loadTableData();
      }
      if (args.item.id === 'edit') {
        this.router.navigate(["/labour-register-detail"], { queryParams: { id: id }, skipLocationChange: true });
      }
    }
  }

  getImageByName(imageName: any): Promise<string> {
    return new Promise((resolve, reject) => {
      this.service.getImageByName(imageName)
        .pipe(
          catchError(err => {
            this.spinner.hide();
            console.error('Error fetching image:', err);
            return of(new Blob()); // Return an empty Blob in case of error
          })
        )
        .subscribe(blob => {
          if (blob && blob.size > 0) {
            const url = URL.createObjectURL(blob);
            resolve(url);  // Resolve the URL of the image
          } else {
            reject('Image not found or Blob is empty.');
          }
        });
    });
  }

//   async getBarcodeBase64(barcode: string): Promise<string> {
//     return new Promise((resolve, reject) => {
//         try {
//             // Create a temporary canvas to draw the barcode
//             const canvas = document.createElement('canvas');
//             JsBarcode(canvas, barcode, {
//                 format:'CODE128',
//                 width: 1,
//                 height: 30,
//                 displayValue: true,
//                 fontSize: 13,
//             });
//             // Convert canvas to base64
//             const barcodeBase64 = canvas.toDataURL('image/png');
//             resolve(barcodeBase64);
//         } catch (error) {
//             reject(`Error generating barcode: ${error}`);
//         }
//     });
// }


  convertImageToBase64(url: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      // img.crossOrigin = 'Anonymous';
      img.src = url;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0);
        const dataURL = canvas.toDataURL('image/png');
        resolve(dataURL);
      };
      img.onerror = (err) => reject(err);
    });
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
