# Employee Management Backend API

Node.js backend assignment for employee management, built with Express, MySQL, and Sequelize.  
An optional React frontend is also included in this repository only as a companion UI for demonstration and manual testing.

## Project Overview

This project was primarily built to satisfy the backend assignment requirements:

- User authentication with secure password hashing
- Protected REST APIs using JWT
- Employee CRUD operations
- Search and filter support
- MySQL database integration
- Modular and scalable backend structure

The backend exposes APIs for login, employee listing, employee creation, employee update, employee deletion, and employee detail retrieval.  
The frontend is not required for the assignment, but it is included as an optional interface on top of the backend APIs.

## Tech Stack Used

- Backend: Node.js, Express.js
- Database: MySQL
- ORM: Sequelize
- Authentication: JWT, bcrypt password hashing
- Validation: express-validator
- Optional frontend: React, Vite, CSS

## Folder Structure

```text
task/
  backend/
    database/              SQL schema and seed scripts
    postman/               Postman collection
    src/
      config/              Environment and database config
      controllers/         Request handlers
      middleware/          Auth and error middleware
      models/              Sequelize models and relations
      routes/              API route definitions
      services/            Business logic
      utils/               Shared helpers
      validators/          Request validations
  frontend/
    src/
      api/                 API client
      styles/              Application CSS
      App.jsx              React screens and components
```

Backend is the primary submission for this assignment.  
`frontend/` is optional and can be ignored if you want to review only the backend deliverables.

## Database Details

Database name: `employee_management`

Tables:

- `users`: stores login users with hashed passwords.
- `departments`: normalized department master table.
- `employees`: stores employees and references `departments.id` through a foreign key.

Database design notes:

- Normalized structure with a separate `departments` table
- Foreign key relationship from `employees.departmentId` to `departments.id`
- Unique constraints for employee email and employee ID
- Seeded admin user for login testing

Schema file:

```text
backend/database/schema.sql
```

Seed file:

```text
backend/database/seed.sql
```

Default login:

```text
Email: admin@example.com
Password: Admin@123
```

## Setup Instructions

### Backend Setup

1. Configure backend environment:

```bash
cd backend
cp .env.example .env
```

Update `.env` with your local MySQL username, password, database name, and JWT secret.

2. Install backend dependencies:

```bash
npm install
```

3. Create the MySQL database and seed starter data.

Option A: use SQL scripts:

```bash
cd ..
mysql -u root -p < backend/database/schema.sql
mysql -u root -p < backend/database/seed.sql
```

Option B: use Sequelize sync and seed:

```bash
cd backend
npm run seed
```

4. Run backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Optional Frontend Setup

The frontend is not required for evaluating the assignment. It is included only as a lightweight UI for interacting with the backend APIs.

1. Configure and run frontend:

```bash
cd ../frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Details

Base URL:

```text
http://localhost:5000/api
```

### Authentication

`POST /api/auth/login`

Purpose:

- Validates user credentials
- Returns JWT token on success
- Returns appropriate error response for invalid credentials

Request:

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

### Employee APIs

All employee APIs require:

```text
Authorization: Bearer <token>
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/employees/listDepartments` | List departments |
| GET | `/api/employees/listEmployees` | List employees with pagination/search/filter |
| GET | `/api/employees/getEmployee/:id` | Get employee by ID |
| POST | `/api/employees/createEmployee` | Add employee |
| PUT | `/api/employees/updateEmployee/:id` | Edit employee |
| DELETE | `/api/employees/deleteEmployee/:id` | Delete employee |

Employee list query parameters:

```text
page, limit, search, status, departmentId
```

Supported validations:

- Required field validation
- Email format validation
- Mobile number format validation
- Duplicate email handling
- Protected route authorization

Create employee request:

```json
{
  "employeeId": "EMP003",
  "name": "Riya Mehta",
  "email": "riya.mehta@example.com",
  "mobileNumber": "9988776655",
  "departmentId": 1,
  "joiningDate": "2025-01-10",
  "status": "ACTIVE"
}
```

## Postman Collection

Import this file into Postman:

```text
backend/postman/Employee-Management-API.postman_collection.json
```

Postman documentation:

```text
backend/postman/README.md
```

Run the Login request first. The collection stores the JWT token automatically for protected employee requests.

## Submission Deliverables

This repository includes the expected backend assignment deliverables:

1. Source code
2. `README.md`
3. Database schema/script in `backend/database/`
4. Postman collection documentation in `backend/postman/`

## Notes

- Passwords are hashed using bcrypt before storage.
- Employee email and employee ID are unique.
- Employee department is normalized using a foreign key.
- API errors use consistent JSON responses.
- Backend code is organized into reusable controllers, services, routes, middleware, models, and validators.
