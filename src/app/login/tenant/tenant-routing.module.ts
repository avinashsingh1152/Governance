import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from 'src/app/service/auth.guard';
import { TenantComponent } from './tenant.component';

const routes: Routes = [
  {
    path: '',
    children:[
      {
        path:'',
        canActivate:[AuthGuard],
        component: TenantComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TenantRoutingModule { }
