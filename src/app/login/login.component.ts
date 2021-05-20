import { Config } from 'src/app/Config/Config';

import { SessionService } from './../service/session.service';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import {
  FirebaseUISignInSuccessWithAuthResult,
  FirebaseUISignInFailure,
} from 'firebaseui-angular';
import { SharedCommonService } from '../service/shared.service';
import { ServerAccess } from '../service/serveraccess.service';
import { AngularFireAuth } from '@angular/fire/auth';
import { AngularFireStorage } from '@angular/fire/storage';
import * as firebase11 from 'firebase';
import { FormGroup } from '@angular/forms';
import { AlertPopComponent } from '../common/alert-pop/alert-pop.component';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  [x: string]: any;

  ClicktoGetOption = false;
  phoneValidator = '[6-9]\\d{9}';
  passwordPattern = '(?=\\D*\\d)(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z]).{8,30}';
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,4}$';
  loginForm: FormGroup;
  phonenNumber = '';
  emailPath = '';
  userDataExist = false;

  // ALERT
  matDialogRef: MatDialogRef<AlertPopComponent>;
  name: string = '';

  constructor(
    private dialog: MatDialog,
    private _session: SessionService,
    private auth: AngularFireAuth,
    private _server: ServerAccess,
    private _commonService: SharedCommonService,
    private titleservice: Title
  ) {
    this.titleservice.setTitle('Governance');
  }

  ngOnInit(): void {
    this.auth.onAuthStateChanged((user) => {
      if (!(user === null)) {
        this._server.matchUserData(user.uid).subscribe((data) => {
          console.log(data);
          var jsonresponse = JSON.parse(JSON.stringify(data));
          if (jsonresponse.value === 'Not Found') {
            this._session.api.session.set(Config.ROUTING_DATA, JSON.stringify(jsonresponse));
            this._session.api.session.set(Config.SESSION_UID, jsonresponse.uid);
            const dialogRef = this.dialog.open(AlertPopComponent, {});
            this.ClicktoGetOption = true;
          } else {
            this.userDataExist = true;
            this.matchDataResponse(user, jsonresponse.value);
          }
        });
      }
    });
  }

  successCallback(signInSuccessData: FirebaseUISignInSuccessWithAuthResult) {
    this._commonService.getLoginData().subscribe((data) => {
      this._server.matchUserData(data).subscribe((response) => {
        var jsonresponse = JSON.parse(JSON.stringify(data));
        if (jsonresponse.value === 'Not Found'){
          this._session.api.session.set(Config.ROUTING_DATA, JSON.stringify(jsonresponse));
          this._session.api.session.set(Config.SESSION_UID, jsonresponse.uid);
          this.OpenModal();
          this.ClicktoGetOption = true;
        }
        else {
          this.userDataExist = true;
          this.matchDataResponse(data, jsonresponse.value);
        }
      });
    });
  }

  errorCallback(errorData: FirebaseUISignInFailure) {
    console.log('Error CallBack');
  }

  uiShownCallback() {
    console.log('UIShowCallBack');
  }

  matchDataResponse(user, value) {
    var format = {
      uid: user,
      type: value,
    };
    this._server.getDataResponse(format).subscribe((response) => {
      console.log(response)
    });
  }

  OpenModal() {
    const dialogRef = this.dialog.open(AlertPopComponent, {});
  }
}
