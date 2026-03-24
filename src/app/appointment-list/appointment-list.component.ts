import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent implements OnInit {

  newAppointmentTitle: string = '';
  newAppointmentDate: Date = new Date();
  appointments: Appointment[] = [];

  ngOnInit(): void {
    let savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      this.appointments = JSON.parse(savedAppointments);
    }
  }

  addAppointment(): void {
    if (this.newAppointmentTitle.trim().length && this.newAppointmentDate) {
      let newAppointment: Appointment = {
        id: this.appointments.length + 1,
        title: this.newAppointmentTitle,
        date: this.newAppointmentDate
      };
      this.appointments.push(newAppointment);
      this.cleanForm();

      this.saveState();
    }
  }

  cleanForm(): void {
    this.newAppointmentTitle = '';
    this.newAppointmentDate = new Date();
  }

  deleteAppointment(index: number): void {
    this.appointments.splice(index, 1);
    this.saveState();
  }

  saveState(): void {
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }



}
