import { Component, OnInit } from '@angular/core';
import { SharedCommonService } from '../../service/shared.service';
import { AuthenticationService } from 'src/app/service/authentication.service';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  loginboolen = false;

  constructor(private sharedService: SharedCommonService, private service: AuthenticationService) { }

  ngOnInit(): void {
    this.callLogin();
  }

  callLogin() {
    this.sharedService.getLoginData().subscribe((data) =>{
      if(data === null){
        this.loginboolen = false;
      } else {
        this.loginboolen = true;
      }
    });
  }
  logout() {
    this.service.signOut();
  }

}
