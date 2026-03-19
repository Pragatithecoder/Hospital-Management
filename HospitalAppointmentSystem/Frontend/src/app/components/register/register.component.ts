import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-4">
          <div class="card p-4">
            <h2 class="text-center mb-4">Register</h2>
            <form (submit)="onSubmit()">
              <div class="mb-3">
                <label>Name</label>
                <input type="text" class="form-control" [(ngModel)]="name" name="name" required>
              </div>
              <div class="mb-3">
                <label>Email</label>
                <input type="email" class="form-control" [(ngModel)]="email" name="email" required>
              </div>
              <div class="mb-3">
                <label>Password</label>
                <input type="password" class="form-control" [(ngModel)]="password" name="password" required>
              </div>
              <div class="mb-3">
                <label>Role</label>
                <select class="form-control" [(ngModel)]="role" name="role">
                  <option value="Patient">Patient</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <button type="submit" class="btn btn-success w-full">Register</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  role = 'Patient';

  constructor(private api: ApiService, private router: Router) {}

  onSubmit() {
    this.api.register({ name: this.name, email: this.email, passwordHash: this.password, role: this.role }).subscribe({
      next: () => {
        alert('Registration successful');
        this.router.navigate(['/login']);
      },
      error: (err) => alert(err.error)
    });
  }
}
