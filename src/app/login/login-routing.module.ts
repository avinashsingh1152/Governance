import { TenantComponent } from './tenant/tenant.component';
import { LandlordComponent } from './landlord/landlord.component';
import { LoginComponent } from './login.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterFormComponent } from './register-form/register-form.component';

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
    loadChildren: () => import('./landlord/landlord-routing.module').then(m => m.LandlordRoutingModule)
  },{
    path: 'tenant',
    loadChildren: () => import('./tenant/tenant-routing.module').then(e => e.TenantRoutingModule)
  },
  {
    path: 'register',
    component: RegisterFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
