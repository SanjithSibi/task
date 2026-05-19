# Employee Management System

Full-stack Employee Management assignment built with a Node.js backend, MySQL database, and React frontend.

## Project Overview

The application provides protected REST APIs for employee management and a React dashboard for login, employee listing, search, filtering, create, update, and delete operations.

## Tech Stack Used

- Backend: Node.js, Express.js
- Database: MySQL
- ORM: Sequelize
- Authentication: JWT, bcrypt password hashing
- Validation: express-validator
- Frontend: React, Vite, CSS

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

## Database Details

Database name: `employee_management`

Tables:

- `users`: stores login users with hashed passwords.
- `departments`: normalized department master table.
- `employees`: stores employees and references `departments.id` through a foreign key.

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

5. Configure and run frontend:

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

## Notes

- Passwords are hashed using bcrypt before storage.
- Employee email and employee ID are unique.
- Employee department is normalized using a foreign key.
- API errors use consistent JSON responses.
- Backend code is organized into reusable controllers, services, routes, middleware, models, and validators.
