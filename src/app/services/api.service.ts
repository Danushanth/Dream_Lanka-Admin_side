import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:5000/api';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  // Users
  getAllUsers(pageNumber: number = 1, pageSize: number = 10): Observable<any> {
    return this.http.get(`${API_URL}/User?pageNumber=${pageNumber}&pageSize=${pageSize}`, {
      headers: this.getHeaders()
    });
  }

  getUserById(id: number): Observable<any> {
    return this.http.get(`${API_URL}/User/${id}`, { headers: this.getHeaders() });
  }

  getUserByEmail(email: string): Observable<any> {
    return this.http.get(`${API_URL}/User/email/${email}`, { headers: this.getHeaders() });
  }

  updateUser(id: number, user: any): Observable<any> {
    return this.http.put(`${API_URL}/User/${id}`, user, { headers: this.getHeaders() });
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${API_URL}/User/${id}`, { headers: this.getHeaders() });
  }

  // Products
  getAllProducts(searchTerm?: string, category?: string, pageNumber: number = 1, pageSize: number = 10): Observable<any> {
    let url = `${API_URL}/Product`;
    if (searchTerm) {
      url = `${API_URL}/Product/search?searchTerm=${searchTerm}&pageNumber=${pageNumber}&pageSize=${pageSize}`;
    } else if (category) {
      url = `${API_URL}/Product/category/${category}?pageNumber=${pageNumber}&pageSize=${pageSize}`;
    }
    return this.http.get(url, { headers: this.getHeaders() });
  }

  getProductById(id: number): Observable<any> {
    return this.http.get(`${API_URL}/Product/${id}`, { headers: this.getHeaders() });
  }

  updateProduct(id: number, product: any): Observable<any> {
    return this.http.put(`${API_URL}/Product/${id}`, product, { headers: this.getHeaders() });
  }

  // Orders
  getOrderById(id: number): Observable<any> {
    return this.http.get(`${API_URL}/Order/${id}`, { headers: this.getHeaders() });
  }

  updateOrderStatus(id: number, status: string, notes?: string): Observable<any> {
    return this.http.put(`${API_URL}/Order/${id}/status`, { status, notes }, { headers: this.getHeaders() });
  }

  // Vendors - Get users with Vendor type
  getVendors(): Observable<any> {
    return this.http.get(`${API_URL}/User?pageNumber=1&pageSize=1000`, { headers: this.getHeaders() });
  }

  // Delivery Partners - Get users with DeliveryPartner type
  getDeliveryPartners(): Observable<any> {
    return this.http.get(`${API_URL}/User?pageNumber=1&pageSize=1000`, { headers: this.getHeaders() });
  }

  // Orders - Get all (filtered on frontend for now)
  getAllOrders(): Observable<any> {
    // Note: Backend doesn't have getAllOrders endpoint yet, will need to be added
    // For now, return empty array or implement pagination through multiple calls
    return this.http.get(`${API_URL}/Order`, { headers: this.getHeaders() });
  }

  // Create User
  createUser(user: any): Observable<any> {
    return this.http.post(`${API_URL}/User`, user, { headers: this.getHeaders() });
  }
}
