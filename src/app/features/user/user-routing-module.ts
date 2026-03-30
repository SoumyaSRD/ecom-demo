import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserList } from './pages/user-list/user-list';
import { UserOperation } from './pages/user-operation/user-operation';
import { UserDetail } from './pages/user-detail/user-detail';
import { UserProfileComponent } from './pages/user-profile/user-profile';

const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', component: UserList },          // /user
      { path: 'profile', component: UserProfileComponent }, // /user/profile
      { path: 'operate', component: UserOperation },  // /user/operate
      { path: 'operate/:id', component: UserOperation },  // /user/operate/1
      { path: ':id', component: UserDetail }    // /user/1
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
