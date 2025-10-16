import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { LabourRegisterDetailService } from './labour-register-detail.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router} from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { catchError, Observable, of, Subject } from 'rxjs';
import Swal from 'sweetalert2';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { WebcamImage } from 'ngx-webcam';
import { environment } from 'src/environments/environment';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-labour-register-detail',
  templateUrl: './labour-register-detail.component.html',
  styleUrl: './labour-register-detail.component.scss'
})
export class LabourRegisterDetailComponent implements OnInit{
  labourForm:any;
  id:string;
  breadCrumbItems: Array<{}>;
  isAdd:boolean=true;
  file:any;
  profile:string;
  showImg:boolean=false;
  isWebCam: boolean=false;
  selectedFile: File | null = null;
  public webcamimg: boolean = false;

   //web cam
   private trigger: Subject<any> = new Subject();
   public webcamImage!:WebcamImage ;
   private nextWebcam: Subject<any> = new Subject();
   public sysImage:any;
   @ViewChild("video", { static: true }) //variable from html
   public video: ElementRef;
   @ViewChild("canvas", { static: true }) //variable from html
  public canvas: ElementRef;

  public captures: string;
  genderList: any[]=["Male","Female"];
  locationList: any[]=[];
  labourGroupList: any[]=[];
  subGroupList: any[] = [];
  allSubGroups: any[];


  constructor(
    private _sanitizer: DomSanitizer,
    private service: LabourRegisterDetailService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.breadCrumbItems = [{ label: 'Labour List',rounterLink:'/labour-register',active:false }, { label: 'Add New Labour', active: true }];
    this.id = this.route.snapshot.queryParams['id'];
    this.labourForm = new FormGroup({
      labourID: new FormControl(this.id),
      mName: new FormControl(''),
      name: new FormControl('', Validators.required),
      nrc: new FormControl(''),
      gender: new FormControl('', Validators.required),
      phone: new FormControl(''),
      labor_Group: new FormControl('', Validators.required),
      subGroup: new FormControl('', Validators.required),
      photo: new FormControl(''),
      address: new FormControl(''),
      location: new FormControl(''),
      remark: new FormControl(''),
      isActive: new FormControl(''),
    });
    this.getLaborGroupList();
    this.getActiveSubGroupList();
    this.getLocationList();
    this.labourForm.get('labor_Group')?.valueChanges.subscribe(groupName => {
      this.onLaborGroupChange(groupName);
    });

    if(this.id!=null && this.id!=undefined){
      this.getLabourById();

    }
  }
  getLabourById() {
    this.spinner.show();
    this.service.getLabourById(this.id)
   .pipe(catchError((err) => of(this.showError(err))))
     .subscribe((result) => {
      this.labourForm.controls['labourID'].setValue(result.labourID);
      this.labourForm.controls['mName'].setValue(result.mName);
      this.labourForm.controls['name'].setValue(result.name);
      this.labourForm.controls['nrc'].setValue(result.nrc);
      this.labourForm.controls['gender'].setValue(result.gender);
      this.labourForm.controls['phone'].setValue(result.phone);
      this.labourForm.controls['labor_Group'].setValue(result.labor_Group);
      this.labourForm.controls['subGroup'].setValue(result.subGroup);
      this.labourForm.controls['address'].setValue(result.address);
      this.labourForm.controls['location'].setValue(result.location);
      this.labourForm.controls['remark'].setValue(result.remark);
      this.labourForm.controls['isActive'].setValue(result.isActive);
      this.isAdd=false;
      this.breadCrumbItems = [{ label: 'Labour List',rounterLink:'/labour-register',active:false }, { label: 'Edit Labour', active: true }];
      this.profile=result.photo;
      if(this.profile){
        this.getImageByName(result.photo);
      }
      this.spinner.hide();
    });
   }

  saveLabour() {
    const formData = this.labourForm.value;
    if(this.isAdd){
      formData.createdUser = localStorage.getItem('currentUser');
      this.addNewLabour(formData);
    }
    else{
      formData.updatedUser = localStorage.getItem('currentUser');
      this.editLabour(formData);
    }
  }

  addNewLabour(data: any) {
    this.spinner.show();
    const formData = new FormData();
    formData.append("LabourID",'1');
    formData.append("MName",data.mName);
    formData.append("Name",data.name);
    formData.append("NRC",data.nrc);
    formData.append("Gender",data.gender);
    formData.append("Address",data.address);
    formData.append("Remark",data.remark);
    formData.append("Phone",data.phone);
    formData.append("IsActive",data.isActive);
    formData.append("location",data.location);
    formData.append("labor_Group",data.labor_Group);
    formData.append("subGroup",data.subGroup);
    formData.append("createdUser",data.createdUser);
    if(this.file!=null && this.file!=undefined){
      formData.append("UploadPhoto", this.file);
    }
    this.service
      .createLabour(formData)
      .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        if (result.status == true) {
          this.spinner.hide();
          this.router.navigate(["/labour-register"]);
        } else {
          this.spinner.hide();
          Swal.fire('Labour', result.messageContent, 'error');
        }
      });
    }

    editLabour(data: any) {
    this.spinner.show();
    const formData = new FormData();
    data.isActive=data.isActive?true:false;
    formData.append("LabourID",this.id);
    formData.append("MName",data.mName);
    formData.append("Name",data.name);
    formData.append("NRC",data.nrc);
    formData.append("Gender",data.gender);
    formData.append("Address",data.address);
    formData.append("Remark",data.remark);
    formData.append("Phone",data.phone);
    formData.append("location",data.location);
    formData.append("IsActive",data.isActive);
    formData.append("labor_Group",data.labor_Group);
    formData.append("subGroup",data.subGroup);
    formData.append("updatedUser",data.updatedUser);
    if(this.file!=null && this.file!=undefined){
      formData.append("UploadPhoto", this.file);
    }
      this.service
        .updateLabour(formData)
        .pipe(catchError((err) => of(this.showError(err))))
        .subscribe((result) => {
          if (result.status == true) {
            this.spinner.hide();
            this.router.navigate(["/labour-register"]);
          } else {
            this.spinner.hide();
            Swal.fire('Labour', result.messageContent, 'error');
          }
        });
     }

    onFileSelected(event: any) {
      const inputElement = event.target as HTMLInputElement;
      if (inputElement.files && inputElement.files[0]) {
        const file = inputElement.files[0];
        const reader = new FileReader();
        reader.onload = () => {
          this.sysImage = reader.result as string;
        };
        reader.readAsDataURL(file);
        this.showImg = true;
        const fileSize = file.size; // Get the size of the file in bytes
        const maxSizeInBytes = 5 * 1024 * 1024; // Set the maximum file size (5 MB)
        if (fileSize > maxSizeInBytes) {
              // Handle the case where the file size exceeds the maximum allowed size
              this.handleFileSizeExceed();
            }
            else{
              this.file =file;
            }
        }
    }

    takePhoto(){
     this.isWebCam=true;
     this.showImg = false;
    }

    public capture() {
      const context = this.canvas.nativeElement
        .getContext("2d")
        .drawImage(this.video.nativeElement, 0, 0, 400, 300);
      this.captures = this.canvas.nativeElement.toDataURL("image/png");
    }

  //new web cam
   public getSnapshot(): void {
    this.trigger.next(void 0);
  }

  public captureImg(webcamImage: WebcamImage): void {
    this.webcamImage = webcamImage;
    this.sysImage = webcamImage.imageAsDataUrl;
    let base64string =this.sysImage;
    base64string=base64string.replace('data:image/jpeg;base64,','')
    const byteArray=new Uint8Array(atob(base64string).split('').map((char)=>char.charCodeAt(0)) );
     // Create a File object with the desired file name and extension
    const fileName = 'captured-image.jpg'; // Specify the desired file name and extension
    this.file = new File([new Blob([byteArray], { type: 'image/jpeg' })], fileName, { type: 'image/jpeg' });
    this.showImg=true;
    this.isWebCam=false;
  }

    public get invokeObservable(): Observable<any> {
    return this.trigger.asObservable();
  }

   public get nextWebcamObservable(): Observable<any> {
    return this.nextWebcam.asObservable();
   }

   private handleFileSizeExceed(): void {
    Swal.fire('Labour', 'File size exceeds the maximum allowed size of 5 MB', 'error');
   }

    getImageByName(imageName: string) {
      this.spinner.show();
      this.service.getImageByName(imageName)
        .pipe(catchError(err => {
          this.spinner.hide();
          console.error('Error fetching image:', err);
          return of(new Blob()); // Return an empty Blob in case of error
        }))
        .subscribe(blob => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            this.sysImage = this._sanitizer.bypassSecurityTrustUrl(url);
            this.showImg = true;
          }
          this.spinner.hide();
        });
    }
    onLaborGroupChange(labor_Group) {
      this.subGroupList = this.allSubGroups.filter(i => i.groupName == labor_Group);
      console.log(this.subGroupList);
    }



    getLocationList() {
      this.service
        .getLocationList()
        .pipe(catchError((err) => of(this.showError(err))))
        .subscribe((result) => {
          this.locationList = result;
        });
    }

   getActiveSubGroupList() {
    this.service.getActiveSubGroupList()
    .pipe(catchError((err) => of(this.showError(err))))
      .subscribe((result) => {
        this.allSubGroups = result;
    });
  }

    getLaborGroupList() {
      this.service
        .getLaborGroupsList()
        .pipe(catchError((err) => of(this.showError(err))))
        .subscribe((result) => {
          this.labourGroupList = result;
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

}
