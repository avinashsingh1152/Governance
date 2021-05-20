import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from 'src/app/service/auth.guard';
import { LandlordComponent } from './landlord.component';

const routes: Routes = [
  {
    path: '',
    children:[
      {
        path:'',
        canActivate:[AuthGuard],
        component: LandlordComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandlordRoutingModule { }
