import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SharedCommonService {
  alertDataMessage = new Subject();
  logincheck = new Subject();

  constructor(private http: HttpClient) {}

  alertdata() {
    return this.alertDataMessage.next();
  }

  getLoginData() {
    return this.logincheck;
  }

  addLoginCheckData(data) {
    if (data === null) {
      this.logincheck.next(data);
      return;
    }
    var jsonData = {
      uid: data.uid,
      displayName: data.displayName,
      email: data.email,
      emailVerified: data.emailVerified,
      phoneNumber: data.phoneNumber,
      photoURL: data.photoURL,
    };
    this.logincheck.next(jsonData);
  }

}
