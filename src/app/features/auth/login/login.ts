import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private router = inject(Router);
  private authService = inject(AuthService);

  onLogin() {
    this.authService.login('test@example.com', 'password').subscribe(() => {
      this.router.navigate(['/product']);
    });
  }

  viewProducts() {
    this.router.navigate(['/product']);
  }
}
