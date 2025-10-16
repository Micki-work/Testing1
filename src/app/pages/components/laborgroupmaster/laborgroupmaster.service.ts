import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};

@Injectable({
  providedIn: 'root'
})

export class LaborgroupmasterService {

  constructor(private http:HttpClient) { }

  getLaborGroupsList() {
    return this.http.get<any>(
      environment.url + 'MasterSetup/GetLaborGroupsData');
  }

  getLaborGroupData() {
    return this.http.get<any>(
      environment.url + 'MasterSetup/GetLaborGroupData'
    );
  }

  createLaborGroup(data: any) {
    return this.http.post<any>(
      environment.url + 'MasterSetup/CreateLaborGroup',
      data,
      httpOptions
    );
  }

  updateLaborGroupData(data: any) {
    return this.http.put<any>(
      environment.url + 'MasterSetup/UpdateLaborGroupData',
      data,
      httpOptions
    );
  }

  deleteLaborGroupData(id: any) {
    return this.http.delete<any>(
      environment.url + 'MasterSetup/DeleteLaborGroupData/' + id,
      httpOptions
    );
  }

}
