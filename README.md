# Student Management API

A simple **REST API** built with **Node.js** and **Express.js** for managing student records. This project demonstrates core backend development concepts including routing, middleware, request validation, error handling, and proper use of HTTP status codes.

---

## Objective

Create a basic REST API that can manage student records (Create, Read, Update, Delete) and demonstrate understanding of backend development concepts using an in-memory data store (no database required).

---

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Web framework for building the REST API
- In-memory **array** as the data store

---

## Project Structure

```
project/
│
├── routes/
│   └── studentRoutes.js     # All /students route handlers (CRUD + validation)
│
├── data/
│   └── students.js           # In-memory array acting as the database
│
├── server.js                 # App entry point, middleware, error handlers
├── package.json               # Dependencies and scripts
└── README.md                  # Documentation (this file)
```

---

## Student Data Structure

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "course": "Computer Engineering"
}
```

| Field  | Type   | Description                          |
|--------|--------|---------------------------------------|
| id     | number | Unique identifier (auto-generated)    |
| name   | string | Full name of the student              |
| email  | string | Email address of the student          |
| course | string | Course/program the student is enrolled in |

---

## Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (comes bundled with Node.js)

### Steps

1. Extract/clone the project folder and navigate into it:
   ```bash
   cd student-management-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

   Or, for development with auto-restart on file changes (requires `nodemon`):
   ```bash
   npm run dev
   ```

4. The server will start at:
   ```
   http://localhost:3000
   ```

---

## API Endpoints

Base URL: `http://localhost:3000`

### 1. Get All Students

| Method | Endpoint    |
|--------|-------------|
| GET    | `/students` |

**Description:** Returns a list of all students.

**Success Response — `200 OK`**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "course": "Computer Engineering"
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "course": "Information Technology"
    }
  ]
}
```

---

### 2. Get Student by ID

| Method | Endpoint        |
|--------|-----------------|
| GET    | `/students/:id` |

**Description:** Returns a single student matching the given ID.

**Success Response — `200 OK`**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "course": "Computer Engineering"
  }
}
```

**Error Response — `404 Not Found`** (student does not exist)
```json
{
  "success": false,
  "message": "Student with ID 99 not found"
}
```

**Error Response — `400 Bad Request`** (id is not a number)
```json
{
  "success": false,
  "message": "Invalid student ID. ID must be a number."
}
```

---

### 3. Add a New Student

| Method | Endpoint    |
|--------|-------------|
| POST   | `/students` |

**Description:** Creates a new student record. The `id` field is auto-generated.

**Request Body**
```json
{
  "name": "Emily Davis",
  "email": "emily@example.com",
  "course": "Mechanical Engineering"
}
```

**Success Response — `201 Created`**
```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "id": 4,
    "name": "Emily Davis",
    "email": "emily@example.com",
    "course": "Mechanical Engineering"
  }
}
```

**Error Response — `400 Bad Request`** (validation failure)
```json
{
  "success": false,
  "message": "Name cannot be empty, Email cannot be empty, Course cannot be empty"
}
```

---

### 4. Update Student Details

| Method | Endpoint        |
|--------|-----------------|
| PUT    | `/students/:id` |

**Description:** Updates the `name`, `email`, and `course` of an existing student.

**Request Body**
```json
{
  "name": "Jane Smith Updated",
  "email": "jane.updated@example.com",
  "course": "Software Engineering"
}
```

**Success Response — `200 OK`**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 2,
    "name": "Jane Smith Updated",
    "email": "jane.updated@example.com",
    "course": "Software Engineering"
  }
}
```

**Error Response — `404 Not Found`**
```json
{
  "success": false,
  "message": "Student with ID 99 not found"
}
```

**Error Response — `400 Bad Request`**
```json
{
  "success": false,
  "message": "Email cannot be empty"
}
```

---

### 5. Delete a Student

| Method | Endpoint        |
|--------|-----------------|
| DELETE | `/students/:id` |

**Description:** Deletes the student matching the given ID.

**Success Response — `200 OK`**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "id": 4,
    "name": "Emily Davis",
    "email": "emily@example.com",
    "course": "Mechanical Engineering"
  }
}
```

**Error Response — `404 Not Found`**
```json
{
  "success": false,
  "message": "Student with ID 99 not found"
}
```

---

## Validation Rules

When creating (`POST`) or updating (`PUT`) a student, the following fields are required and **cannot be empty**:

- `name`
- `email`
- `course`

If any of these fields are missing or empty, the API responds with `400 Bad Request` and a message listing all the validation errors found, e.g.:

```json
{
  "success": false,
  "message": "Name cannot be empty, Email cannot be empty"
}
```

---

## HTTP Status Codes Used

| Status Code | Meaning               | When it's used                                              |
|-------------|-----------------------|---------------------------------------------------------------|
| `200 OK`               | Request succeeded                  | Successful GET, PUT, DELETE                  |
| `201 Created`          | Resource created                   | Successful POST (new student added)          |
| `400 Bad Request`      | Invalid input from client          | Validation errors, invalid ID format         |
| `404 Not Found`        | Resource not found                 | Student ID doesn't exist, unknown route      |
| `500 Internal Server Error` | Unexpected server-side error | Any unhandled exception                      |

---

## Error Handling

The API handles errors at multiple levels:

1. **Validation errors** — checked before any data mutation; return `400` with descriptive messages.
2. **Not found errors** — return `404` when a student ID doesn't exist.
3. **Invalid ID format** — return `400` if `:id` is not a valid number.
4. **Malformed JSON body** — return `400` if the request body isn't valid JSON.
5. **Unknown routes** — return `404` with a message indicating the route doesn't exist.
6. **Unhandled/unexpected errors** — caught by a global error-handling middleware and return `500`.

---

## Postman Testing Examples

You can test this API using [Postman](https://www.postman.com/) or any REST client (Thunder Client, Insomnia, curl, etc.). A ready-to-import Postman collection (`postman_collection.json`) is included in this project — just open Postman → **Import** → select the file.

Below are manual examples for each endpoint:

### 1. Get All Students
- **Method:** `GET`
- **URL:** `http://localhost:3000/students`
- **Body:** none

### 2. Get Student by ID
- **Method:** `GET`
- **URL:** `http://localhost:3000/students/1`
- **Body:** none

### 3. Add a New Student
- **Method:** `POST`
- **URL:** `http://localhost:3000/students`
- **Headers:** `Content-Type: application/json`
- **Body (raw → JSON):**
  ```json
  {
    "name": "Emily Davis",
    "email": "emily@example.com",
    "course": "Mechanical Engineering"
  }
  ```

### 4. Update a Student
- **Method:** `PUT`
- **URL:** `http://localhost:3000/students/2`
- **Headers:** `Content-Type: application/json`
- **Body (raw → JSON):**
  ```json
  {
    "name": "Jane Smith Updated",
    "email": "jane.updated@example.com",
    "course": "Software Engineering"
  }
  ```

### 5. Delete a Student
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/students/4`
- **Body:** none

### Testing Validation Errors
- **Method:** `POST`
- **URL:** `http://localhost:3000/students`
- **Headers:** `Content-Type: application/json`
- **Body (raw → JSON):**
  ```json
  {
    "name": "",
    "email": "",
    "course": ""
  }
  ```
- **Expected Response:** `400 Bad Request`
  ```json
  {
    "success": false,
    "message": "Name cannot be empty, Email cannot be empty, Course cannot be empty"
  }
  ```

### Testing with curl

```bash
# Get all students
curl http://localhost:3000/students

# Get student by ID
curl http://localhost:3000/students/1

# Add a new student
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Emily Davis","email":"emily@example.com","course":"Mechanical Engineering"}'

# Update a student
curl -X PUT http://localhost:3000/students/2 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Updated","email":"jane.updated@example.com","course":"Software Engineering"}'

# Delete a student
curl -X DELETE http://localhost:3000/students/4
```

---

## Notes

- Data is stored **in memory** (a JavaScript array in `data/students.js`). Restarting the server resets the data back to the initial seed values.
- This project does not include any UI — it is purely a backend REST API intended for testing with tools like Postman, Insomnia, or curl.
- IDs are auto-incremented based on the current highest ID in the array.
