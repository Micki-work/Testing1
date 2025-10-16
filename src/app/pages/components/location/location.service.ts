import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
};

@Injectable({
  providedIn: 'root'
})
export class LocationService {

  constructor(private http: HttpClient) {}

  getLocation() {
    return this.http.get<any>(
      environment.url + 'MasterSetup/GetLocationList'
    );
  }

  createLocation(data: any) {
    return this.http.post<any>(
      environment.url + 'MasterSetup/CreateLocation',
      data,
      httpOptions
    );
  }

  updateLocation(data: any) {
    return this.http.put<any>(
      environment.url + 'MasterSetup/UpdateLocation',
      data,
      httpOptions
    );
  }

  deleteLocation(id: any) {
    return this.http.delete<any>(
      environment.url + 'MasterSetup/DeleteLocation/' + id,
      httpOptions
    );
  }
}
