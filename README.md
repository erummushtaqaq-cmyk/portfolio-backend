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

## Database Models

### User
- username (String, required, unique, min 3 chars)
- email (String, required, unique, valid email format)
- password (String, required, hashed with bcrypt, min 6 chars)
- timestamps (createdAt, updatedAt)

### Project
- title (String, required)
- description (String, required)
- techStack (Array of Strings)
- category (String, one of: Web Development, Mobile Development, Graphic Design, Data Analysis)
- status (String, one of: Planning, In Progress, Completed)
- githubLink (String, optional, validated URL)
- liveLink (String, optional, validated URL)
- owner (ObjectId, references User)
- timestamps (createdAt, updatedAt)
- Indexes: text index on title/techStack, index on category, status, owner

### Skill
- name (String, required)
- level (String)
- owner (ObjectId, references User)

### ActivityLog
- user (ObjectId, references User)
- action (String, one of: LOGIN, PROJECT_CREATED, PROJECT_UPDATED, PROJECT_DELETED, PROFILE_UPDATED)
- details (String)
- timestamps (createdAt)

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| MONGODB_URI | MongoDB Atlas connection string | Yes |
| JWT_SECRET | Secret key used to sign JWT tokens | Yes |
| PORT | Port the server listens on (Railway auto-assigns in production) | No, defaults to 5000 locally |

Never commit the .env file to version control. It is excluded via .gitignore.

## Performance & Optimization Notes

- Database indexes added on the Project model (title/techStack text index, category, status, owner) to speed up search and filter queries.
- Pagination implemented on the projects list endpoint to avoid loading large result sets at once.
- Rate limiting (100 requests per 15 minutes per IP) protects against excessive load and abuse.
- Centralized error handling avoids duplicate error-handling logic across routes.
