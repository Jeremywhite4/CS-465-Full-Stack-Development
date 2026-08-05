import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TripDataService } from '../../services/trip-data.service';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTripComponent {
  newTrip: Trip = {
    _id: '',
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };
  submitted = false;
  message: string = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  onSubmit(): void {
    this.submitted = true;
    this.tripDataService.addTrip(this.newTrip).subscribe({
      next: (trip) => {
        this.message = 'Trip added successfully!';
        this.cdr.detectChanges();
        setTimeout(() => this.router.navigate(['']), 1500);
      },
      error: (err) => {
        this.message = 'Error adding trip: ' + err.message;
        this.submitted = false;
        this.cdr.detectChanges();
      }
    });
  }
}
