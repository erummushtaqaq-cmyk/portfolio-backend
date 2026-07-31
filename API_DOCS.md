# API Documentation - Portfolio Management System

Base URL: http://localhost:5000/api

## Authentication

### Register a new user
POST /auth/register

Request Body:
{
  "username": "string (required)",
  "email": "string (required, valid email)",
  "password": "string (required, min 6 characters)"
}

Success Response: 201 Created
Error Responses: 400 (missing fields), 409 (user already exists)

### Login
POST /auth/login

Request Body:
{
  "email": "string (required)",
  "password": "string (required)"
}

Success Response: 200 OK
Error Responses: 400 (missing fields), 401 (invalid credentials)

## Projects

### Get all projects
GET /projects
Query params (optional): search, category, status, page, limit
Success Response: 200 OK, returns projects array + pagination info

### Get a single project
GET /projects/:id
Success Response: 200 OK
Error Responses: 400 (invalid ID), 404 (not found)

### Create a project
POST /projects (requires Authorization: Bearer token)
Request Body:
{
  "title": "string (required)",
  "description": "string (required)",
  "category": "string (required)",
  "techStack": ["array of strings"],
  "githubLink": "string (optional, valid URL)",
  "liveLink": "string (optional, valid URL)"
}
Success Response: 201 Created
Error Responses: 400 (validation), 401 (no/invalid token)

### Update a project
PUT /projects/:id (requires Authorization: Bearer token, owner only)
Success Response: 200 OK
Error Responses: 400, 403 (not owner), 404 (not found)

### Delete a project
DELETE /projects/:id (requires Authorization: Bearer token, owner only)
Success Response: 200 OK
Error Responses: 400, 403, 404

### Get available categories
GET /projects/categories/list
Success Response: 200 OK

## Skills
GET /skills
POST /skills (requires token)
PUT /skills/:id (requires token)
DELETE /skills/:id (requires token)

## Profile
GET /profile (requires token)
PUT /profile (requires token)

## Dashboard
GET /dashboard/stats (requires token)

## Authentication Header Format
Protected routes require this header:
Authorization: Bearer YOUR_JWT_TOKEN

## Rate Limiting
All routes limited to 100 requests per 15-minute window per IP.

## Error Response Format
All errors follow this structure:
{ "message": "Description of the error" }
