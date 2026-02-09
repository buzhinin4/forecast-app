import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@app/core/services/auth-service';

@Component({
  selector: 'app-error404-page',
  imports: [],
  templateUrl: './error404-page.html',
  styleUrl: './error404-page.scss',
})
export class Error404Page {
  private authService = inject(AuthService);
  private router = inject(Router);

  public goBack() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    } else {
      this.router.navigate(['/auth/login']);
    }
  }
}
