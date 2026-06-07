# Basic REST API with CRUD Operations

A production-ready Node.js and Express.js API for managing users with in-memory storage, UUID-based IDs, input validation, and centralized error handling.

## Features

- Create, read, update, and delete users
- UUID-based user IDs
- Email format validation
- Positive age validation
- Centralized error handling
- In-memory storage only (no database)
- Ready for local testing with Postman or curl

## Tech Stack

- Node.js
- Express.js
- UUID

## Project Structure

basic-rest-api/
├── server.js
├── package.json
└── README.md

## Installation

1. Navigate to the project folder:
   ```bash
   cd "Basic REST API"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Run the Application

Start the server:

```bash
npm start
```

For development mode with auto-reload:

```bash
npm run dev
```

The app will run at:

```text
http://localhost:3000
```

## API Endpoints

### Health Check

GET /health

Response:

```json
{
  "success": true,
  "message": "API is running successfully.",
  "timestamp": "2026-06-07T00:00:00.000Z"
}
```

### Create User

POST /users

Request body:

```json
{
  "name": "Pratik",
  "email": "pratik@example.com",
  "age": 20
}
```

### Get All Users

GET /users

### Get User by ID

GET /users/:id

### Update User

PUT /users/:id

### Delete User

DELETE /users/:id

## Validation Rules

- Name is required
- Email is required
- Email must be in valid format
- Age must be a positive number

## Example Test Commands

Create a user:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Pratik","email":"pratik@example.com","age":20}'
```

Get all users:

```bash
curl http://localhost:3000/users
```

Get one user:

```bash
curl http://localhost:3000/users/<ID>
```

Update a user:

```bash
curl -X PUT http://localhost:3000/users/<ID> \
  -H "Content-Type: application/json" \
  -d '{"name":"Pratik Updated","age":21}'
```

Delete a user:

```bash
curl -X DELETE http://localhost:3000/users/<ID>
```

## Submission Notes

This project is ready for internship submission as a complete REST API implementation with clean structure, validation, and documentation.
