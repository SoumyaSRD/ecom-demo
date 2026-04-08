import { Component, inject } from '@angular/core';
import { FakeApiService } from '../../../../core/services/fakeapi.service';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css',
})
export class UserDetail {
  private fakeApi = inject(FakeApiService);

  constructor() {
    this.fakeApi.getUsers().subscribe(data => console.log(data));
  }
}
