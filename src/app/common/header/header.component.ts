import { ServerAccess } from './../../service/serveraccess.service';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { SharedCommonService } from '../../service/shared.service';
import { AuthenticationService } from 'src/app/service/authentication.service';
import { Config } from 'src/app/Config/Config';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  loginboolen = false;

  constructor(
    private session: ServerAccess,
    private route: Router,
    private sharedService: SharedCommonService,
    private service: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.callLogin();
  }
  edit() {
    this.route.navigate(['/landlord']);
  }

  callLogin() {
    const data = sessionStorage.getItem(Config.SESSION_UID);
    if (data === null) {
      this.loginboolen = false;
    } else {
      this.loginboolen = true;
    }
  }
  logout() {
    this.service.signOut();
  }
}
