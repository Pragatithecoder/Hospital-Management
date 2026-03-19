import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-doctor-list',
  template: `
    <div class="container mt-4">
      <h2>Available Doctors</h2>
      <div class="row">
        <div class="col-md-4 mb-3" *ngFor="let doctor of doctors">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">{{doctor.name}}</h5>
              <p class="card-text">{{doctor.specialization}}</p>
              <p class="text-muted">Available: {{doctor.availableFrom}} - {{doctor.availableTo}}</p>
              <button class="btn btn-primary" (click)="selectDoctor(doctor)">Book Appointment</button>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="selectedDoctor" class="mt-4 p-4 border rounded bg-light">
        <h3>Book with {{selectedDoctor.name}}</h3>
        <form (submit)="book()">
          <div class="mb-3">
            <label>Date</label>
            <input type="date" class="form-control" [(ngModel)]="bookingDate" name="date" required>
          </div>
          <div class="mb-3">
            <label>Time</label>
            <input type="time" class="form-control" [(ngModel)]="bookingTime" name="time" required>
          </div>
          <button type="submit" class="btn btn-success">Confirm Booking</button>
          <button type="button" class="btn btn-secondary ms-2" (click)="selectedDoctor = null">Cancel</button>
        </form>
      </div>
    </div>
  `
})
export class DoctorListComponent implements OnInit {
  doctors: any[] = [];
  selectedDoctor: any = null;
  bookingDate = '';
  bookingTime = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getDoctors().subscribe(data => this.doctors = data);
  }

  selectDoctor(doctor: any) {
    this.selectedDoctor = doctor;
  }

  book() {
    const appointment = {
      doctorId: this.selectedDoctor.id,
      appointmentDate: this.bookingDate,
      appointmentTime: this.bookingTime
    };
    this.api.bookAppointment(appointment).subscribe({
      next: () => {
        alert('Booked!');
        this.selectedDoctor = null;
      },
      error: (err) => alert(err.error)
    });
  }
}
