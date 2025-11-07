import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats = {
    totalVendors: 0,
    totalCustomers: 0,
    totalDeliveryPartners: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0
  };

  isLoading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;
    
    // Load all users to categorize
    this.apiService.getAllUsers(1, 1000).subscribe({
      next: (users: any[]) => {
        this.stats.totalVendors = users.filter((u: any) => u.userType === 2).length;
        this.stats.totalCustomers = users.filter((u: any) => u.userType === 1).length;
        this.stats.totalDeliveryPartners = users.filter((u: any) => u.userType === 3).length;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading dashboard data:', err);
        this.isLoading = false;
      }
    });

    // TODO: Load orders and revenue data when endpoints are available
    this.stats.totalOrders = 0;
    this.stats.pendingOrders = 0;
    this.stats.totalRevenue = 0;
  }
}
