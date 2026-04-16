# Mini Laundry Order Management System

This project is a simple and functional Mini Laundry Order Management System built using a backend-first approach. It allows a dry cleaning store to create orders, track their status, calculate billing, and view dashboard insights.

---

## 📁 Project Structure


```text
project-root/
  backend/
  frontend/
```


---

## 🛠 Tech Stack

### Backend
- Node.js
- Express
- Nodemon
- In-memory storage (arrays)

### Frontend
- React (Vite)
- Fetch API

---

## 🚀 Features Implemented

### Backend
- Create laundry orders
- Automatic bill calculation based on garment type and quantity
- Unique order ID generation
- Default order status as `RECEIVED`
- Strict status flow:
  - `RECEIVED → PROCESSING → READY → DELIVERED`
- Filter orders by:
  - status
  - customer name
  - phone
- Dashboard data:
  - total orders
  - total revenue
  - orders per status

### Frontend
- Create Order page
- Orders List page
- Update order status
- Dashboard page
- API integration with backend (`http://localhost:5000`)

---

## ⚙️ Setup Instructions

### 1. Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```


---

### 2. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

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

---

## 🤖 AI Usage Report

This project was built using AI tools such as ChatGPT and Codex.

### Tools Used
- ChatGPT
- Codex

### Sample Prompts Used
- "Build a Node.js Express API for laundry order management"
- "Create React frontend to display and update orders"
- "Add filtering and dashboard APIs"

### Where AI Helped
- Generated initial backend structure (routes, APIs)
- Helped create frontend components
- Speeded up development process

### Issues with AI Code
- Some API logic was incorrect
- Status flow allowed skipping steps initially
- Missing validations in some parts

### Improvements Made
- Fixed status flow validation
- Improved API logic and filtering
- Cleaned code structure for readability

---

## ⚖️ Tradeoffs

- Used in-memory storage instead of database (for simplicity)
- Did not implement authentication
- UI kept simple and functional

---

## 🚀 Future Improvements

- Add MongoDB database
- Add authentication (JWT)
- Improve UI/UX
- Add estimated delivery date
- Deploy application

---

## 🎯 Conclusion

This project demonstrates quick execution, effective use of AI tools, and practical problem-solving while building a working system.
