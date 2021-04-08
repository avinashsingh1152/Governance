import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { SharedCommonService } from './shared.service';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  constructor(
    public afAuth: AngularFireAuth, // Inject Firebase auth service
    private shared: SharedCommonService,
    private router: Router
  ) {}

  checkLoginStatus() {
    this.afAuth.onAuthStateChanged((user) => {
      this.shared.addLoginCheckData(user);
    });
  }

  // Sign up with email/password
  signUp(email, password) {
    return this.afAuth
      .createUserWithEmailAndPassword(email, password)
      .then((result) => {
        window.alert('You have been successfully registered!');
        console.log(result.user);
      })
      .catch((error) => {
        window.alert(error.message);
      });
  }

  // Sign in with email/password
  signIn(email, password) {
    return this.afAuth
      .signInWithEmailAndPassword(email, password)
      .then((result) => {})
      .catch((error) => {
        window.alert(error.message);
      });
  }

  signOut() {
    return this.afAuth.signOut().then(() => {
      this.shared.addLoginCheckData(null);
      this.router.navigateByUrl('/');
    });
  }

  
}
