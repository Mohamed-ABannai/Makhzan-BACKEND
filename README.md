## Project Name
- makhzan

## Project Description
- Makhzan is a full-stack MERN internal management dashboard built for wholesale businesses that purchase stock from suppliers and sell in bulk to retail shops. It replaces manual spreadsheets with a centralized, role-controlled platform for managing suppliers, product categories, warehouse inventory, retail shop accounts, and multi-item paid sales invoices—automatically updating stock levels in real time and preventing overselling.


## User Stories

## Features

## Project structure

## Entity relationship diagram




## API Endpoints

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

## Technology Stack

1. React
2. node.js
3. mongoose
4. express

## Future Enhancement


## Credit