import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Location } from '@angular/common';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};
@Injectable({
  providedIn: 'root'
})
export class GateInService {
  constructor (private http: HttpClient, ) { }

  getLocationList() {
    return this.http.get<any>(environment.url + 'MasterSetup/GetLocationList/');
  }

  getGateInList(fromDate: any, toDate: any, location:any) {
    return this.http.get<any>(environment.url + 'GateProcess/GetGateInList/?from=' + fromDate + '&to=' + toDate + '&location=' + location);
  }

  // getGateInList(fromDate: string, toDate: string, location: string) {
  //   return this.http.get<any>(`${environment.url}GateProcess/GetGateInList/?from=${fromDate}&to=${toDate}&location=${location}`);
  // }


  deleteGateIn(id: any) {
    return this.http.delete<any>(environment.url + 'GateProcess/DeleteGateIn/' + id, httpOptions);
  }

  createGateIn(data: any) {
    return this.http.post<any>(environment.url + 'GateProcess/SaveGateIn', data, httpOptions);
  }

  getLabourById(id: any) {
    return this.http.get<any>(environment.url + 'GateProcess/GetGateInById/?id=' + id) ;
  }
}
