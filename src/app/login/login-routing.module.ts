import { TenantComponent } from './tenant/tenant.component';
import { LandlordComponent } from './landlord/landlord.component';
import { LoginComponent } from './login.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login'
  },
  {
    path: 'login',
    component: LoginComponent
  },{
    path: 'landlord',
    component: LandlordComponent,
    loadChildren: () => import('./landlord/landlord-routing.module').then(m => m.LandlordRoutingModule)
  },{
    path: 'tenant',
    component: TenantComponent,
    loadChildren: () => import('./tenant/tenant-routing.module').then(e => e.TenantRoutingModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
