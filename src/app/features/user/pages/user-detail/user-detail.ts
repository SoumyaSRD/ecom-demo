import { Component } from '@angular/core';
import { Test } from '../../../../services/test';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css',
})
export class UserDetail {

  constructor(private test: Test) {
    this.test.getDummy().subscribe(data => console.log(data));
  }
}
