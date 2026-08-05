import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TripDataService } from '../../services/trip-data.service';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {
  trip!: Trip;
  submitted = false;
  message: string = '';
  private tripCode: string = '';

  constructor(
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';
    this.tripDataService.getTripByCode(this.tripCode).subscribe({
      next: (trips) => {
        if (trips && trips.length > 0) {
          this.trip = trips[0];
          // Format date for input field
          if (this.trip.start) {
            this.trip.start = new Date(this.trip.start).toISOString().split('T')[0];
          }
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = 'Error loading trip: ' + err.message;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.tripDataService.updateTrip(this.tripCode, this.trip).subscribe({
      next: (trip) => {
        this.message = 'Trip updated successfully!';
        this.cdr.detectChanges();
        setTimeout(() => this.router.navigate(['']), 1500);
      },
      error: (err) => {
        this.message = 'Error updating trip: ' + err.message;
        this.submitted = false;
        this.cdr.detectChanges();
      }
    });
  }
}
