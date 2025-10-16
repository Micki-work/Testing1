import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};

@Injectable({
  providedIn: 'root'
})
export class LaborgroupsService {
  constructor(private http:HttpClient) { }

  getLaborGroupsData() {
    return this.http.get<any>(
      environment.url + 'MasterSetup/GetLaborGroupsData',httpOptions
    );
  }

  createLaborGroups(data: any) {
    return this.http.post<any>(
      environment.url + 'MasterSetup/CreateLaborGroups',
      data,
      httpOptions
    );
  }

  updateLaborGroupsData(data: any) {
    return this.http.put<any>(
      environment.url + 'MasterSetup/UpdateLaborGroupsData',
      data,
      httpOptions
    );
  }

  deleteLaborGroupsData(id: any) {
    return this.http.delete<any>(
      environment.url + 'MasterSetup/DeleteLaborGroupsData/' + id,
      httpOptions
    );
  }
}
