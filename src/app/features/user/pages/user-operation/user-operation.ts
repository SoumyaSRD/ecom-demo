import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FakeApiService } from '../../../../core/services/fakeapi.service';

@Component({
  selector: 'app-user-operation',
  standalone: false,
  templateUrl: './user-operation.html',
  styleUrl: './user-operation.css',
})
export class UserOperation {
  private router = inject(Router);
  private fakeApi = inject(FakeApiService);

  constructor() {
    this.onLogin()
  }


  onLogin() {
    // this.router.navigate(['/user']);
    this.fakeApi.getUsers().subscribe(data => console.log(data));
  }
}
