import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};
@Injectable({
  providedIn: 'root'
})
export class LabourRegisterService {
  constructor (private http: HttpClient, ) { }

  getLabourList() {
    return this.http.get<any>(environment.url + 'GateProcess/GetLabourList');
  }

  deleteLabour(id: any) {
    return this.http.delete<any>(environment.url + 'GateProcess/DeleteLabour/' + id, httpOptions);
  }
    // Method to get image by name
    getImageByName(imageName: any): Observable<Blob> {
      const url = `${environment.url}GateProcess/ImageDownload/?imageName=${imageName}`;
      return this.http.get(url, { responseType: 'blob' });
    }
}
