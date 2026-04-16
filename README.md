# Mini Laundry Order Management System

This project is a fully working mini laundry order management system with separate backend and frontend folders.

## Project Structure

```text
project-root/
  backend/
  frontend/
```

## Tech Stack

### Backend

- Node.js
- Express
- Nodemon
- In-memory storage using arrays

### Frontend

- React
- Vite
- Fetch API

## Features

### Backend

- Create laundry orders
- Calculate total order amount from garment type and quantity
- Generate unique order IDs
- Default order status as `RECEIVED`
- Update order status only in this flow:
  - `RECEIVED -> PROCESSING -> READY -> DELIVERED`
- Filter orders by:
  - status
  - customer name
  - phone
- Dashboard summary:
  - total orders
  - total revenue
  - orders per status

### Frontend

- Create Order page
- Orders List page
- Status update action
- Dashboard page
- API integration with backend at `http://localhost:5000`

## Backend Setup

Open a terminal in VS Code and run:

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

## Frontend Setup

Open another terminal in VS Code and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

### 1. Create Order

`POST /api/orders`

Sample request body:

```json
{
  "customerName": "Sandesh",
  "phone": "1234567890",
  "garments": [
    { "type": "Shirt", "quantity": 2 }
  ]
}
```

### 2. Update Order Status

`PUT /api/orders/:id/status`

Sample request body:

```json
{
  "status": "PROCESSING"
}
```

### 3. Get Orders

`GET /api/orders`

Optional query params:

- `status`
- `customerName`
- `phone`

Example:

```text
/api/orders?status=READY
```

### 4. Dashboard

`GET /api/dashboard`

## Price List

- Shirt = 10
- Pants = 15
- Saree = 20

## How to Run in VS Code

1. Open the project root folder in VS Code.
2. Open one terminal for backend and one terminal for frontend.
3. Start backend first.
4. Start frontend next.
5. Open the frontend URL shown by Vite in your browser.

## Notes

- No database is used.
- All data is stored in memory, so restarting the backend clears existing orders.
- Backend and frontend are already separated into their own folders.
