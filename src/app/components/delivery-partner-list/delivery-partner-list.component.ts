import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ApiService } from '../../services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-delivery-partner-list',
  templateUrl: './delivery-partner-list.component.html',
  styleUrls: ['./delivery-partner-list.component.scss']
})
export class DeliveryPartnerListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'isVerified', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  isLoading = true;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDeliveryPartners();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  loadDeliveryPartners(): void {
    this.isLoading = true;
    this.apiService.getAllUsers(1, 1000).subscribe({
      next: (users: any[]) => {
        const partners = users.filter((u: any) => u.userType === 3);
        this.dataSource.data = partners;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading delivery partners:', err);
        this.snackBar.open('Error loading delivery partners', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  approvePartner(partner: any): void {
    // TODO: Implement approve logic
    this.snackBar.open('Approval feature coming soon', 'Close', { duration: 3000 });
  }
}
