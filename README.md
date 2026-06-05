# Task Manager API

A RESTful Task Management Backend built using Node.js, Express.js, MongoDB, and JWT Authentication.

## Features

* User Registration
* User Login
* Password Hashing using bcryptjs
* JWT Authentication
* Protected Routes
* Create Tasks
* View Tasks
* Update Tasks
* Delete Tasks
* MongoDB Database Integration

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Authentication

* JWT (JSON Web Tokens)
* bcryptjs

### Development Tools

* Postman
* Git
* GitHub
* Nodemon

## Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── userController.js
│   └── taskController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Task.js
│
├── routes/
│   ├── userRoutes.js
│   ├── taskRoutes.js
│   └── testRoutes.js
│
├── utils/
│   └── generateToken.js
│
├── .env
├── server.js
└── package.json
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

## API Endpoints

### Authentication

#### Register User

```http
POST /api/users/register
```

#### Login User

```http
POST /api/users/login
```

### Tasks

#### Create Task

```http
POST /api/tasks
```

#### Get All Tasks

```http
GET /api/tasks
```

#### Update Task

```http
PUT /api/tasks/:id
```

#### Delete Task

```http
DELETE /api/tasks/:id
```

## Learning Outcomes

This project demonstrates:

* REST API Development
* Authentication & Authorization
* JWT Implementation
* MongoDB Database Design
* Mongoose ODM Usage
* CRUD Operations
* Middleware Development
* Secure Password Storage
* Git Feature Branch Workflow

## Future Improvements

* React Frontend
* Task Categories
* Task Search & Filtering
* Due Date Notifications
* User Profile Management
* Deployment to Cloud

## Author

Dulan Vishwajith

Software Engineering Student
