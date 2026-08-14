import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService } from '../../services/trip-data.service';
import { Trip } from '../../models/trip';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, RouterModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  message: string = '';
  loading: boolean = true;

  constructor(
    private tripDataService: TripDataService,
    private cdr: ChangeDetectorRef,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  getTrips(): void {
    this.loading = true;
    this.tripDataService.getTrips().subscribe({
      next: (trips) => {
        this.trips = trips;
        this.loading = false;
        this.message = trips.length > 0 ? '' : 'No trips found in database.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.message = 'Error retrieving trips: ' + (err.message || err.statusText || JSON.stringify(err));
        this.cdr.detectChanges();
      }
    });
  }

  onDeleteTrip(tripCode: string): void {
    this.tripDataService.deleteTrip(tripCode).subscribe({
      next: () => {
        this.trips = this.trips.filter(t => t.code !== tripCode);
        this.message = 'Trip deleted successfully!';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.message = '';
          this.cdr.detectChanges();
        }, 3000);
      },
      error: (err) => {
        this.message = 'Error deleting trip: ' + (err.message || err.statusText || JSON.stringify(err));
        this.cdr.detectChanges();
      }
    });
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}
