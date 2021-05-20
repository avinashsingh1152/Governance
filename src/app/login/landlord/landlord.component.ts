import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Config } from 'src/app/Config/Config';
import { SessionService } from 'src/app/service/session.service';

@Component({
  selector: 'app-landlord',
  templateUrl: './landlord.component.html',
  styleUrls: ['./landlord.component.scss']
})
export class LandlordComponent implements OnInit {

  constructor(private router: Router ,private title: Title, private session: SessionService) { 
    this.title.setTitle('Governance | Landlord');
  }

  ngOnInit(): void {
    const data = JSON.parse(this.session.api.session.get(Config.ROUTING_DATA))
    console.log(data.value);
    if(data.value === 'Not Found') {
      sessionStorage.setItem(Config.ROUTING_PAGE, 'landlord');
      this.router.navigate(['register']);
    }
  }

}
