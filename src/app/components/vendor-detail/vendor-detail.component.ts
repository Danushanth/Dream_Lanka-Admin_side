import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-vendor-detail',
  templateUrl: './vendor-detail.component.html',
  styleUrls: ['./vendor-detail.component.scss']
})
export class VendorDetailComponent implements OnInit {
  vendor: any = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadVendor(id);
  }

  loadVendor(id: number): void {
    this.isLoading = true;
    this.apiService.getUserById(id).subscribe({
      next: (vendor) => {
        this.vendor = vendor;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading vendor:', err);
        this.snackBar.open('Error loading vendor details', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  approveVendor(): void {
    // TODO: Implement approve logic
    this.snackBar.open('Approval feature coming soon', 'Close', { duration: 3000 });
  }

  goBack(): void {
    this.location.back();
  }
}
