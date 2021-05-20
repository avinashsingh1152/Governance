import { Router } from '@angular/router';
import { Config } from '../../Config/Config';
import { SessionService } from '../../service/session.service';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import {
  FirebaseUISignInSuccessWithAuthResult,
  FirebaseUISignInFailure,
} from 'firebaseui-angular';
import { SharedCommonService } from '../../service/shared.service';
import { ServerAccess } from '../../service/serveraccess.service';
import { AngularFireAuth } from '@angular/fire/auth';
import { AngularFireStorage, AngularFireUploadTask } from '@angular/fire/storage';
import * as firebase11 from 'firebase';
import { finalize } from 'rxjs/operators';

import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-register-form',
  templateUrl: './register-form.component.html',
  styleUrls: ['./register-form.component.scss'],
})
export class RegisterFormComponent implements OnInit {

  uploadProgress: Observable<number>;
  tenantForm: FormGroup;
  tenantPath: {};
  landlordForm: FormGroup;
  imagePath;
  task: AngularFireUploadTask;
  CheckType = '';
  phoneValidator = '[6-9]\\d{9}';
  passwordPattern = '(?=\\D*\\d)(?=[^a-z]*[a-z])(?=[^A-Z]*[A-Z]).{8,30}';
  emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,4}$';
  loginForm: FormGroup; // not use
  phonenNumber = '';
  emailPath = '';
  userDataExist = false;
  data;

  constructor(
    private router: Router,
    private storage: AngularFireStorage,
    private _session: SessionService,
    private auth: AngularFireAuth,
    private _server: ServerAccess,
    private _commonService: SharedCommonService,
    private titleservice: Title,
    private fb: FormBuilder
  ) {
    this.titleservice.setTitle('Governance | Register');
  }

  ngOnInit(): void {
    this.data = this._session.api.session.get(Config.ROUTING_PAGE);
    if (this.data === 'tenant') {
      this.tenent();
    }
    if (this.data === 'landlord'){
     this.landlord(); 
    }

    this.auth.onAuthStateChanged((user) => {
      if (!(user === null)) {
        this._server.matchUserData(user.uid).subscribe((data) => {
          console.log(data);
          var jsonresponse = JSON.parse(JSON.stringify(data));
          if (jsonresponse.value === 'Not Found') {
            this._session.api.session.set(Config.SESSION_UID, jsonresponse.uid);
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
        if (jsonresponse.value === 'Not Found') {
          this._session.api.session.set(Config.SESSION_UID, jsonresponse.uid);
        } else {
          this.userDataExist = true;
          this.matchDataResponse(data, jsonresponse.value);
        }
      });
    });
    // console.log("Success"+ (JSON.stringify(signInSuccessData)));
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
    console.log(format);
    this._server.getDataResponse(format).subscribe((response) => {
      console.log(response);
    });
  }

  async loginUser() {
    if (this.loginForm.value.verifyEmail === false) {
      alert('Email must be verifyed');
      return;
    }
    var formData = this.loginForm.value;
    console.log(this.loginForm.value);
    var updateProfil = this.auth.currentUser;
    (await updateProfil).updateProfile({
      displayName: formData.fullName,
      photoURL: 'https://www.google.com',
    });
    (await updateProfil).updateEmail(formData.email);
    if (this.phonenNumber === '') {
    }
  }

  fileUpload(fileInput) {
    console.log(fileInput.target.id);
    console.log(fileInput.target.files);
    console.log(fileInput.target.files[0]);
    this.storage.upload('userIdtest/', fileInput.target.files[0]);
  }

  // Tenant All Function

  tenent() {
    this.tenantForm = this.fb.group({
      tenantFormFullName: new FormControl('', [Validators.required]),
      tenantFormEmail: new FormControl('', [
        Validators.required,
        Validators.email,
      ]),
      tenantFormAddress: new FormControl('', [Validators.required]),
      tenantFormPhoto: new FormControl(''),
      tenantFormAadhar: new FormControl('', [Validators.required]),
      tenantFormCollegePanCard: new FormControl('', [Validators.required]),
      tenantFormGuardianName: new FormControl('', [Validators.required]),
      tenantFormGuardianAddress: new FormControl('', [Validators.required]),
      tenantFormGuardianPhoneNumber: new FormControl('', [
        Validators.required,
        ,
        Validators.pattern(this.phoneValidator),
      ]),
      tenantFormGuardianPanCard: new FormControl('', [Validators.required]),
    });
  }

  tenantLogin() {
    this.tenantForm.value['uid'] = this._session.api.session.get(Config.SESSION_UID);
    this.tenantForm.value['path'] = this.tenantPath;
    console.log(this.tenantForm.valid);
    console.log(this.tenantForm.value);
    if(this.tenantForm.value) {
      this._server.tenantSendFormData(this.tenantForm.value).subscribe((response) => {
        console.log(response)
      });
    }
  }

  async fileUploadTenant(fileInput, type) {
    if(fileInput.target.files[0] === undefined)
      return ;
    const extension = (fileInput.target.files[0].name).split('.')[1];
    const path = Config.TENANT+'/'+this._session.api.session.get(Config.SESSION_UID)+'/'+type +'.'+extension;
    this.task = this.storage.upload(path, fileInput.target.files[0]);
    this.uploadProgress = this.task.percentageChanges();
    this.tenantPath[type] = path;
  }

  
  // LanndLord

  landlord() {
    this.landlordForm = this.fb.group({
      landlordFormFullName: new FormControl('', [Validators.required]),
      landlordFormEmail: new FormControl('', [
        Validators.required,
        Validators.email,
      ]),
      landlordFormAddress: new FormControl('', [Validators.required]),
      landlordFormPhoto: new FormControl(''),
      landlordFormAadhar: new FormControl('', [Validators.required]),
      landlordFormCollegePanCard: new FormControl('', [Validators.required]),
      landlordFormGuardianName: new FormControl('', [Validators.required]),
      landlordFormGuardianAddress: new FormControl('', [Validators.required]),
      landlordFormGuardianPhoneNumber: new FormControl('', [
        Validators.required,
        ,
        Validators.pattern(this.phoneValidator),
      ]),
      landlordFormGuardianPanCard: new FormControl('', [Validators.required]),
    });
  }

  landlordLogin() {
    console.log(this.landlordForm);
  }

  async fileUploadLandlord(fileInput, type) {
    console.log(this.imagePath);
    if(fileInput.target.files[0] === undefined)
      return ;
    const extension = (fileInput.target.files[0].name).split('.')[1];
    const path = Config.LANDLORD+'/'+this._session.api.session.get(Config.SESSION_UID)+'/'+type +'.'+extension;

    this.task = this.storage.upload(path, fileInput.target.files[0]);
    this.uploadProgress = this.task.percentageChanges();
    this.tenantForm['landlordForm'+type] = path;
  //   this.task.snapshotChanges().pipe(
  //     finalize(() => this.tenantForm['landlordForm'+type] = fileRef.getDownloadURL() )
  //  )
  // .subscribe()
  //   // (await this.task).ref.getDownloadURL().then(url => { this.imagePath = url });
  }

}

