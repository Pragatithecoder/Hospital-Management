import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-appointments',
  template: `
    <div class="container mt-4">
      <h2>My Appointments</h2>
      <table class="table table-striped mt-3">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let appt of appointments">
            <td>{{appt.doctorName}}</td>
            <td>{{appt.appointmentDate | date}}</td>
            <td>{{appt.appointmentTime}}</td>
            <td><span class="badge bg-success">{{appt.status}}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class AppointmentsComponent implements OnInit {
  appointments: any[] = [];
  constructor(private api: ApiService) {}
  ngOnInit() {
    this.api.getAppointments().subscribe(data => this.appointments = data);
  }
}
