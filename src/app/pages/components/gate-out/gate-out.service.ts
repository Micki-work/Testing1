import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};
@Injectable({
  providedIn: 'root'
})
export class GateOutService {
  constructor (private http: HttpClient, ) { }

  getLocationList() {
    return this.http.get<any>(environment.url + 'MasterSetup/GetLocationList/');
  }

  getGateOutList(fromDate: any, toDate: any, location:any) {
    return this.http.get<any>(environment.url + 'GateProcess/GetGateOutList/?from=' + fromDate + '&to=' + toDate + '&location=' + location);
  }

  deleteGateOut(id: any) {
    return this.http.delete<any>(environment.url + 'GateProcess/DeleteGateOut/' + id, httpOptions);
  }

  createGateOut(data: any) {
    return this.http.put<any>(environment.url + 'GateProcess/SaveGateOut', data, httpOptions);
  }


  getGateOutById(id: any) {
    return this.http.get<any>(environment.url + 'GateProcess/GetGateOutById/?id=' + id) ;
  }
}
