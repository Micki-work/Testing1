import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};
@Injectable({
  providedIn: 'root'
})
export class LabourRegisterDetailService {

  constructor (private http: HttpClient, ) { }
  getLaborGroupsList() {
    return this.http.get<any>(
      environment.url + 'MasterSetup/GetLaborGroupsData'
    );
  }

  getLocationList() {
    return this.http.get<any>(
      environment.url + 'MasterSetup/GetLocationList'
    );
  }
  getActiveSubGroupList() {
    return this.http.get<any>(environment.url + 'MasterSetup/GetLaborGroupData');
  }

  createLabour(data: any) {
    return this.http.post<any>(environment.url + 'GateProcess/SaveLabour/',  data,{
      reportProgress: true,
    });
  }

  getLabourById(id: any) {
    return this.http.get<any>(environment.url + 'GateProcess/GetLabourById/?id=' + id) ;
  }

  updateLabour(data: any) {
    return this.http.put<any>(environment.url + 'GateProcess/UpdateLabour/',  data,{
      reportProgress: true,
    });
  }

  // Method to get image by name
  getImageByName(imageName: any): Observable<Blob> {
    const url = `${environment.url}GateProcess/ImageDownload/?imageName=${imageName}`;
    return this.http.get(url, { responseType: 'blob' });
  }
}
