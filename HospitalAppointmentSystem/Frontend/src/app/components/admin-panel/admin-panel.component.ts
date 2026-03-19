import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin-panel',
  template: `
    <div class="container mt-4">
      <h2>Admin Panel - Add Doctor</h2>
      <div class="card p-4 mt-3">
        <form (submit)="addDoctor()">
          <div class="mb-3">
            <label>Doctor Name</label>
            <input type="text" class="form-control" [(ngModel)]="name" name="name" required>
          </div>
          <div class="mb-3">
            <label>Specialization</label>
            <input type="text" class="form-control" [(ngModel)]="spec" name="spec" required>
          </div>
          <div class="row">
            <div class="col">
              <label>Available From</label>
              <input type="time" class="form-control" [(ngModel)]="from" name="from" required>
            </div>
            <div class="col">
              <label>Available To</label>
              <input type="time" class="form-control" [(ngModel)]="to" name="to" required>
            </div>
          </div>
          <button type="submit" class="btn btn-dark mt-4">Add Doctor</button>
        </form>
      </div>
    </div>
  `
})
export class AdminPanelComponent {
  name = '';
  spec = '';
  from = '';
  to = '';

  constructor(private api: ApiService) {}

  addDoctor() {
    const doctor = { name: this.name, specialization: this.spec, availableFrom: this.from, availableTo: this.to };
    this.api.addDoctor(doctor).subscribe({
      next: () => {
        alert('Doctor added!');
        this.name = ''; this.spec = ''; this.from = ''; this.to = '';
      },
      error: () => alert('Failed to add doctor')
    });
  }
}
