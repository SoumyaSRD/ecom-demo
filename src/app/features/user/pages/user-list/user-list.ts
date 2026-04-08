import { Component, inject, signal } from '@angular/core';
import { User } from '../../interface/user.interface';
import { Router } from '@angular/router';
import { FakeApiService } from '../../../../core/services/fakeapi.service';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private router = inject(Router);
  users = signal<User[]>([]);

  constructor(private fakeApi: FakeApiService) {
    this.fakeApi.getUsers().subscribe(data => this.users.set(data));
  }

  viewUser(user: User) {
    this.router.navigate(['/user', user.id]);
  }

  editUser(user: User) {
    this.router.navigate(['/user/operate', user.id]);
  }

  deleteUser(id: number) {
    console.log('delete user', id);
  }
}
