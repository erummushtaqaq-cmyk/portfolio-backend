# Portfolio Management System Backend

A RESTful backend API for a Portfolio Management System built with Node.js, Express.js, and MongoDB. The application provides secure user authentication using JWT and allows authenticated users to manage portfolio projects through CRUD operations.

## Features

- User registration and login
- JWT authentication
- Password hashing with bcrypt
- Protected API routes
- Create, Read, Update, and Delete (CRUD) portfolio projects
- MongoDB database integration
- Centralized error handling
- RESTful API architecture

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/erummushtaqaq-cmyk/portfolio-backend.git
cd portfolio-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create a .env file

Add the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### 4. Start the server

```bash
npm start
```

For development:

```bash
npm run dev
```

The server will run on:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and receive JWT |

### Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/projects | Get all projects |
| GET | /api/projects/:id | Get a project by ID |
| POST | /api/projects | Create a new project |
| PUT | /api/projects/:id | Update a project |
| DELETE | /api/projects/:id | Delete a project |

## Project Structure

```
portfolio-backend/
│
├── middleware/
├── models/
├── routes/
├── .env
├── package.json
├── server.js
└── README.md
```

## Future Improvements

- Image upload support
- Search, filtering, and pagination
- Swagger/OpenAPI documentation
- Dashboard analytics
- Cloud deployment (Render/Railway)

## Author

**Fatima Qureshi**

GitHub:
https://github.com/erummushtaqaq-cmyk
## Live Demo

The backend is deployed and live at:
https://outstanding-reverence-production-3491.up.railway.app

Example health check:
GET https://outstanding-reverence-production-3491.up.railway.app/
