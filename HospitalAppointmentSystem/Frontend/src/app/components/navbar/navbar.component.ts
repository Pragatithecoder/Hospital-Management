import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand" routerLink="/">Hospital System</a>
        <div class="navbar-nav">
          <a class="nav-link" routerLink="/doctors">Doctors</a>
          <a class="nav-link" routerLink="/my-appointments">My Appointments</a>
          <a class="nav-link" routerLink="/admin">Admin</a>
          <button class="btn btn-outline-light ms-3" (click)="logout()">Logout</button>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(private router: Router) {}
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
