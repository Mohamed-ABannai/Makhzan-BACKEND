# Makhzan ERP Backend API

## Overview

Makhzan is a full-stack MERN internal management dashboard built for wholesale businesses that purchase stock from suppliers and sell in bulk to retail shops. It replaces manual spreadsheets with a centralized, role-controlled platform for managing suppliers, product categories, warehouse inventory, retail shop accounts, and multi-item paid sales invoices automatically updating stock levels in real time and preventing overselling.

## Related Links

- **Backend API:**
- **Frontend Application:**
- **Frontend Repository:** https://github.com/Mohamed-ABannai/Makhzan-FrontEnd

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- dotenv
- Morgan
- CORS
- Express Rate Limit
- Multer
- Nodemailer
- Axios
- React Router
- Jest
- Supertest

## Features

- User authentication using JWT
- Password hashing using bcrypt
- Role-based authorization (Admin and Staff)
- Staff account management
- Automated staff welcome emails
- Supplier and customer management
- Product category management
- Inventory and stock management
- Automatic SKU generation
- Product image and staff avatar uploads
- Multi-item sales invoices
- Automatic stock deduction and overselling prevention
- Automatic invoice total calculation
- Request validation
- MongoDB relationships
- API rate limiting
- Error handling with HTTP status codes

## Project Structure

```text
makhzan-backend/
├── README.md
├── package.json
├── server.js
├── config/
│   ├── db.js
│   └── mailer.js
├── middleware/
│   ├── rateLimiters.js
│   ├── requireAdmin.js
│   ├── requireStaff.js
│   ├── upload.js
│   ├── validateObjectId.js
│   └── verifyToken.js
├── models/
│   ├── Categories.js
│   ├── Customer.js
│   ├── Inventory.js
│   ├── Invoices.js
│   ├── Invoices_item.js
│   ├── Suppliers.js
│   └── User.js
├── routes/
│   ├── auth.routes.js
│   ├── categories.routes.js
│   ├── customers.routes.js
│   ├── inventory.routes.js
│   ├── invoices.routes.js
│   ├── suppliers.routes.js
│   └── users.routes.js
└── utils/
    └── sendStaffEmail.js
```

### Folder Responsibilities

| Folder | Purpose |
|--------|---------|
| `config` | Database connection and email configuration |
| `middleware` | Authentication, authorization, validation, file uploads and rate limiting |
| `models` | Mongoose schemas and models |
| `routes` | Express route definitions and request handling |
| `utils` | Reusable utility functions and email services |
| `server.js` | Express application configuration, database connection and server startup |

## Getting Started

### Prerequisites

Install:

- Node.js
- MongoDB locally or a MongoDB Atlas account

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Mohamed-ABannai/Makhzan-BACKEND
cd makhzan-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create `.env` in the root directory:

```env
PORT=3000
MONGODB_URI=your-connection-string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your-jwt-secret
EMAIL_USER=your-email-address
EMAIL_PASS=your-google-app-password
```

### 4. Start the development server

```bash
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

## Database Models

### User

| Field | Type | Rules |
|-------|------|-------|
| `username` | String | Required, unique, trimmed, lowercase |
| `email` | String | Required, unique, trimmed, lowercase |
| `firstName` | String | Trimmed, lowercase |
| `lastName` | String | Trimmed, lowercase |
| `hashedPassword` | String | Required, hashed |
| `role` | String | Required, `admin` or `staff`, default `staff` |
| `avatar` | Object | Image buffer and content type |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Generated automatically |

### Suppliers

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | Required, trimmed |
| `phone` | String | Trimmed |
| `email` | String | Required, unique, trimmed, lowercase |
| `address` | String | Required, trimmed |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Generated automatically |

### Customer

| Field | Type | Rules |
|-------|------|-------|
| `shopName` | String | Required, trimmed |
| `contactName` | String | Required, trimmed |
| `phone` | String | Required, trimmed |
| `address` | String | Required, trimmed |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Generated automatically |

### Categories

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | Required, unique, trimmed |
| `description` | String | Trimmed |
| `code` | Number | Required, unique, minimum 1 |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Generated automatically |

### Inventory

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | Required, trimmed |
| `sku` | String | Required, unique, automatically generated |
| `costPrice` | Number | Required, minimum 0 |
| `sellPrice` | Number | Required, minimum 0 |
| `quantity` | Number | Required, minimum 0, default 0 |
| `supplier` | ObjectId | Required, references Suppliers |
| `category` | ObjectId | Required, references Categories |
| `minStock` | Number | Minimum 0, default 10 |
| `image` | Object | Image buffer and content type |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Generated automatically |

### Invoices

| Field | Type | Rules |
|-------|------|-------|
| `customer` | ObjectId | Required, references Customer |
| `createdBy` | ObjectId | Required, references User |
| `totalAmount` | Number | Required, minimum 0 |
| `items` | Array | At least one invoice item |
| `createdAt` | Date | Generated automatically |
| `updatedAt` | Date | Generated automatically |

### Invoice Items

Invoice items are embedded within the Invoices model.

| Field | Type | Rules |
|-------|------|-------|
| `inventory` | ObjectId | Required, references Inventory |
| `quantity` | Number | Required, minimum 1 |
| `unitPrice` | Number | Required, minimum 0 |

## Entity Relationships

The Makhzan ERP Entity Relationship Diagram (ERD) illustrates the database structure and relationships between users, suppliers, customers, categories, inventory, invoices and invoice items.

![Makhzan ERP Entity Relationship Diagram](ERD/MakhzanERD.png)


## API Base URL

Local development:

```text
http://localhost:3000
```

Production:

## Endpoints

### Authentication

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/auth/signin` | Sign in to the system | Public |

### Users

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/users` | Create a staff account | Admin |
| GET | `/api/users` | Get all users | Admin |
| GET | `/api/users/:id` | Get a specific user | Admin |
| PUT | `/api/users/:id` | Update user information | Admin |
| DELETE | `/api/users/:id` | Delete a user | Admin |

### Suppliers

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/suppliers` | Create a supplier | Admin |
| GET | `/api/suppliers` | Get all suppliers | Admin, Staff |
| GET | `/api/suppliers/:id` | Get a specific supplier | Admin, Staff |
| PUT | `/api/suppliers/:id` | Update supplier information | Admin |
| DELETE | `/api/suppliers/:id` | Delete a supplier | Admin |

### Customers

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/customers` | Create a customer | Admin, Staff |
| GET | `/api/customers` | Get all customers | Admin, Staff |
| GET | `/api/customers/:id` | Get a specific customer | Admin, Staff |
| PUT | `/api/customers/:id` | Update customer information | Admin, Staff |
| DELETE | `/api/customers/:id` | Delete a customer | Admin |

### Categories

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/categories` | Create a category | Admin |
| GET | `/api/categories` | Get all categories | Admin, Staff |
| GET | `/api/categories/:id` | Get a specific category | Admin, Staff |
| PUT | `/api/categories/:id` | Update category information | Admin |
| DELETE | `/api/categories/:id` | Delete a category | Admin |

### Inventory

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/inventory` | Add a product to inventory | Admin |
| GET | `/api/inventory` | Get all inventory products | Admin, Staff |
| GET | `/api/inventory/:id` | Get a specific product | Admin, Staff |
| PUT | `/api/inventory/:id` | Update product information, prices and quantity | Admin |
| DELETE | `/api/inventory/:id` | Delete a product | Admin |

### Invoices

| Method | Path | Description | Access |
|--------|------|-------------|--------|
| POST | `/api/invoices` | Create an invoice and deduct stock | Admin, Staff |
| GET | `/api/invoices` | Get all invoices | Admin, Staff |
| GET | `/api/invoices/:id` | Get a specific invoice with its items | Admin, Staff |

## Status Codes

| Status | Meaning in this API |
|-------:|---------------------|
| `200` | Successful request |
| `201` | Resource created successfully |
| `400` | Invalid request |
| `401` | Authentication required or invalid |
| `403` | Access forbidden |
| `404` | Resource not found |
| `409` | Resource conflict |
| `429` | Too many requests |
| `500` | Internal server error |

## Testing

Run tests:

```bash
npm test
```

Tests should use a dedicated test database or an in-memory database.

## Future Enhancements

- Automated email notifications for low-stock and out-of-stock products.
- Barcode scanning for faster inventory management and invoice creation.
- Purchase order management to track stock purchases from suppliers.
- Advanced financial reports for sales, expenses and profit analysis.
- Multi-warehouse support to manage inventory across multiple locations.

## Team Members

| Name | GitHub | Responsibilities |
|------|--------|------------------|
| Mohamed Abdulla | [Mohamed-ABannai](https://github.com/Mohamed-ABannai) | Task distribution, full-stack development, database design and API development |
| Amir | [amirAlsharabi](https://github.com/amirAlsharabi) | Full-stack development, database design and API development |

## Credits
Special thanks to our instructor, Omer Kaml, and the supporting instructors at General Assembly for their guidance, support and encouragement throughout this project.
