# DreamLanka Admin Web Application

Angular-based admin panel for managing the DreamLanka marketplace platform.

## Features

- **Dashboard**: Overview statistics (vendors, customers, orders, revenue)
- **Vendor Management**: View, approve, and manage vendors
- **Delivery Partner Management**: View, approve, and manage delivery partners
- **Product Moderation**: Browse, search, and moderate products
- **Order Management**: View orders and update status
- **User Management**: View and manage all users

## Setup

```bash
npm install
ng serve
```

Navigate to `http://localhost:4200`

## Default Login

- Email: `admin@dreamlanka.com`
- Password: `admin123`

## Configuration

Update API URL in `src/app/services/api.service.ts`:
```typescript
const API_URL = 'http://localhost:5000/api';
```

## Build

```bash
ng build --prod
```

## Technologies

- Angular 17
- Angular Material
- RxJS
- TypeScript
