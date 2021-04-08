import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TenantComponent } from './login/tenant/tenant.component';
import { LandlordComponent } from './login/landlord/landlord.component';
import { LoginComponent } from './login/login.component';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {firebase, firebaseui, FirebaseUIModule} from 'firebaseui-angular';
import {AngularFireModule} from '@angular/fire';
import {AngularFireAuthModule} from '@angular/fire/auth';
import { AuthenticationService } from "./service/authentication.service";
import { AlertPopComponent } from './common/alert-pop/alert-pop.component';
import { SharedCommonService } from './service/shared.service';

import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './common/header/header.component';
import { ServerAccess } from './service/serveraccess.service';

import { MaterialModule } from './material.module';

import {ReactiveFormsModule} from '@angular/forms';


const firebaseUiAuthConfig: firebaseui.auth.Config = {
  signInFlow: 'popup',
  signInOptions: [
    // firebase.auth.GoogleAuthProvider.PROVIDER_ID,
    // {
    //   requireDisplayName: true,
    //   provider: firebase.auth.EmailAuthProvider.PROVIDER_ID
    // },
    { 
      provider :firebase.auth.PhoneAuthProvider.PROVIDER_ID,
      recaptchaParameters: {
        type: 'image', // 'audio'
        size: 'normal', // 'invisible' or 'compact'
        badge: 'bottomleft' //' bottomright' or 'inline' applies to invisible.
      },
      defaultCountry: 'IN'
    }
  ],
  tosUrl: '<your-tos-link>',
  privacyPolicyUrl: '<your-privacyPolicyUrl-link>',
  credentialHelper: firebaseui.auth.CredentialHelper.GOOGLE_YOLO
};
const firebaseConfig = {
  apiKey: "AIzaSyBTWpPnPqnALhMEZovvz2Y-C18Z7NMx5Vw",
  authDomain: "governance-da1f4.firebaseapp.com",
  databaseURL: "https://governance-da1f4.firebaseio.com",
  projectId: "governance-da1f4",
  storageBucket: "governance-da1f4.appspot.com",
  messagingSenderId: "187438228109",
  appId: "1:187438228109:web:d644e366f2d07623b3b8c4",
  measurementId: "G-KW57N7WFST"
};

@NgModule({
  declarations: [
    AppComponent,
    TenantComponent,
    LandlordComponent,
    LoginComponent,
    AlertPopComponent,
    HeaderComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    AngularFireModule.initializeApp(firebaseConfig),
    AngularFireAuthModule,
    FirebaseUIModule.forRoot(firebaseUiAuthConfig),
    HttpClientModule,
    MaterialModule,
    ReactiveFormsModule
  ],
  providers: [
    Title,
    AuthenticationService,
    SharedCommonService,
    ServerAccess
  ],
  bootstrap: [AppComponent],
  entryComponents: [AlertPopComponent],
})
export class AppModule {}
