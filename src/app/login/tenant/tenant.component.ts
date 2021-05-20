import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Config } from 'src/app/Config/Config';
import { SessionService } from 'src/app/service/session.service';

@Component({
  selector: 'app-tenant',
  templateUrl: './tenant.component.html',
  styleUrls: ['./tenant.component.scss']
})
export class TenantComponent implements OnInit {

  constructor(private router: Router ,private title: Title, private session: SessionService) { 
    this.title.setTitle('Governance | Tenant');
  }

  ngOnInit(): void {
    const data = JSON.parse(this.session.api.session.get(Config.ROUTING_DATA))
    console.log(data.value);
    if(data.value === 'Not Found') {
      sessionStorage.setItem(Config.ROUTING_PAGE, 'tenant');
      this.router.navigate(['register']);
    }
  }
}
