import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Test } from '../../../../services/test';

@Component({
  selector: 'app-user-operation',
  standalone: false,
  templateUrl: './user-operation.html',
  styleUrl: './user-operation.css',
})
export class UserOperation {
  constructor(private router: Router, private test: Test) {
    this.onLogin()


  }


  onLogin() {
    // this.router.navigate(['/user']);
    this.test.getDummy().subscribe(data => console.log(data));
  }
}
