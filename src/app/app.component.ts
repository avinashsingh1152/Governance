import { AuthenticationService } from 'src/app/service/authentication.service';
import { Component, HostListener } from '@angular/core';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit{
  title = 'governance-web';
  navFixed: boolean = false;
  private scrollOffset: number = 70;

  constructor(private firebaseLogin: AuthenticationService){
  }
  ngOnInit() {
    this.firebaseLogin.checkLoginStatus();
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.navFixed =
      (window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0) > this.scrollOffset;
  }
}
