import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-vendor-list',
  templateUrl: './vendor-list.component.html',
  styleUrls: ['./vendor-list.component.scss']
})
export class VendorListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'userType', 'isVerified', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  isLoading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadVendors();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  loadVendors(): void {
    this.isLoading = true;
    this.apiService.getAllUsers(1, 1000).subscribe({
      next: (users: any[]) => {
        // Filter only vendors (UserType = 2)
        const vendors = users.filter((u: any) => u.userType === 2);
        this.dataSource.data = vendors;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading vendors:', err);
        this.snackBar.open('Error loading vendors', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  viewVendor(id: number): void {
    this.router.navigate(['/vendors', id]);
  }

  approveVendor(vendor: any): void {
    // TODO: Implement approve vendor logic
    this.snackBar.open('Vendor approval feature coming soon', 'Close', { duration: 3000 });
  }
}
