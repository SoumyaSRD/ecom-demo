import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserRoutingModule } from './user-routing-module';

import { UserDetail } from './pages/user-detail/user-detail';
import { UserOperation } from './pages/user-operation/user-operation';
import { UserProfileComponent } from './pages/user-profile/user-profile';
import { UserList } from './pages/user-list/user-list';


@NgModule({
  declarations: [
    UserList,
    UserDetail,
    UserOperation,
    UserProfileComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    UserRoutingModule
  ],
  providers: [DatePipe]
})
export class UserModule { }
