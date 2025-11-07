import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.scss']
})
export class OrderDetailComponent implements OnInit {
  order: any = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadOrder(id);
  }

  loadOrder(id: number): void {
    this.isLoading = true;
    this.apiService.getOrderById(id).subscribe({
      next: (order) => {
        this.order = order;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading order:', err);
        this.snackBar.open('Error loading order details', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  updateStatus(status: string): void {
    this.apiService.updateOrderStatus(this.order.id, status).subscribe({
      next: () => {
        this.snackBar.open('Order status updated', 'Close', { duration: 3000 });
        this.loadOrder(this.order.id);
      },
      error: (err) => {
        this.snackBar.open('Error updating order status', 'Close', { duration: 3000 });
      }
    });
  }

  goBack(): void {
    this.location.back();
  }
}
