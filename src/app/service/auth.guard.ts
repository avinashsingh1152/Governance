import { Config } from './../Config/Config';
import { SessionService } from './session.service';
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private _session: SessionService,
    private myRoute: Router){
  }
  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    const data = this._session.api.session.get(Config.SESSION_UID)
    if(data === null){
      this.myRoute.navigate(['login']);
      return false;
    }else{
      return true;      
    }
  }
  
}
