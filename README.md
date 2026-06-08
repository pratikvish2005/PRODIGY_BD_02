# MongoDB REST API for User Management

A production-ready Node.js + Express REST API that stores users in MongoDB using Mongoose ODM, with centralized validation, async/await controllers, and professional project organization for internship submission.

## Features

- MongoDB persistence with Mongoose ODM
- CRUD endpoints for users
- Environment-based MongoDB connection settings
- Input validation and user-friendly error handling
- Async/await throughout the API
- Centralized error middleware and route organization
- Static front-end served from the public folder

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

basic-rest-api/
├── config/
│   └── db.js
├── controllers/
│   └── userController.js
├── middleware/
│   ├── asyncHandler.js
│   ├── errorHandler.js
│   └── notFound.js
├── models/
│   └── User.js
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── routes/
│   └── userRoutes.js
├── .env
├── package.json
└── server.js

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start a local MongoDB instance on port 27017, or update the value in `.env` to your own Atlas connection string.
3. Start the API:
   ```bash
   npm start
   ```
4. Open the app at:
   ```text
   http://localhost:3000
   ```

## Environment Variables

The project uses `.env` for configuration:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/basic-rest-api
```

## API Endpoints

- POST /users
- GET /users
- GET /users/:id
- PUT /users/:id
- DELETE /users/:id
- GET /health

## Example Requests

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

## Notes

This version is ready for internship submission and demonstrates MongoDB persistence, clean route/controller separation, and modern Express development practices.
