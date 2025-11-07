import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent implements OnInit {
  orders: any[] = [];
  isLoading = true;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // TODO: Implement order listing when endpoint is available
    this.isLoading = false;
    this.snackBar.open('Order listing feature coming soon', 'Close', { duration: 3000 });
  }

  viewOrder(id: number): void {
    this.router.navigate(['/orders', id]);
  }
}
