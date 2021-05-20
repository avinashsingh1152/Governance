import { Config } from './../../Config/Config';
import { Component, NgZone } from '@angular/core';

import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-alert-pop',
  templateUrl: './alert-pop.component.html',
  styleUrls: ['./alert-pop.component.scss'],
})
export class AlertPopComponent {
  constructor(
    private router: Router,
    private _ngZone: NgZone,
    private dialogRef: MatDialogRef<AlertPopComponent>
  ) {}
  // confirmButtonText = 'Tenant';
  // cancelButtonText = 'Landlord';
  // constructor(
  //   @Inject(MAT_DIALOG_DATA) private data: any,
  //   private dialogRef: MatDialogRef<AlertPopComponent>
  // ) {
  //   if (data) {
  //     if (data.buttonText) {
  //       this.confirmButtonText = data.buttonText.ok || this.confirmButtonText;
  //       this.cancelButtonText = data.buttonText.cancel || this.cancelButtonText;
  //     }
  //   }
  // }

  // onConfirmClick(): void {
  //   this.dialogRef.close(true);
  // }

  tenant() {
    this.dialogRef.close(true);
    this._ngZone.run(() => {
      this.router.navigate(['/tenant']);
    });
  }

  landlord() {
    this.dialogRef.close(true);
    this._ngZone.run(() => {
      this.router.navigate(['/landlord']);
    });
  }
}
