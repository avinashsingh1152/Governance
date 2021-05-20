import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const PortLocation = {
  matchData: 'http://localhost:3100/loginData',
  postUserDataTenant: 'http://localhost:3100/tenantData',
  getTypeResponse: "http://localhost:3100/getTypeResponse",
  sendTenantRegisterFormData: "http://localhost:3100/tenantRegisterFormData",
};

@Injectable()
export class ServerAccess {
  // const match = "http://localhost:3100/loginData";

  constructor(private http: HttpClient) {}

  matchUserData(data) {
    var value = {uid: data};
    
    return this.http.post(PortLocation.matchData, value);
  }

  getDataResponse(data) {
    return this.http.post(PortLocation.getTypeResponse, data);
  }

  sendUserDataTenant(data) {
    return this.http.post(PortLocation.postUserDataTenant, data);
  }

  tenantSendFormData(data) {
    return this.http.post(PortLocation.sendTenantRegisterFormData, data);
  }

}
