# Postman Collection Documentation

Collection file:

```text
backend/postman/Employee-Management-API.postman_collection.json
```

## Import Steps

1. Open Postman.
2. Click Import.
3. Select `backend/postman/Employee-Management-API.postman_collection.json`.
4. Confirm the import.

## Collection Variables

The collection includes:

| Variable | Value |
| --- | --- |
| `baseUrl` | `http://localhost:5000/api` |
| `token` | Auto-filled after login |

## How To Use

1. Start the backend server:

```bash
cd backend
npm run dev
```

2. Run the Login request first:

```text
POST {{baseUrl}}/auth/login
```

Default credentials:

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

3. The Login request saves the JWT token into the collection variable `token`.
4. Run protected employee APIs. They use this header automatically:

```text
Authorization: Bearer {{token}}
```

## Included Requests

| Method | Request | Endpoint |
| --- | --- | --- |
| POST | Login | `{{baseUrl}}/auth/login` |
| GET | List Departments | `{{baseUrl}}/employees/listDepartments` |
| GET | List Employees | `{{baseUrl}}/employees/listEmployees` |
| POST | Create Employee | `{{baseUrl}}/employees/createEmployee` |
| GET | Get Employee | `{{baseUrl}}/employees/getEmployee/1` |
| PUT | Update Employee | `{{baseUrl}}/employees/updateEmployee/1` |
| DELETE | Delete Employee | `{{baseUrl}}/employees/deleteEmployee/1` |
