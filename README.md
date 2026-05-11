# Task Management API

## Project Description

This is a production-ready Task Management API built using Node.js, Express.js, and MongoDB.

The project includes:
- JWT Authentication
- CRUD Operations
- Database Indexing
- In-memory Caching
- Cloud Deployment
- Performance Optimization
- Environment Variables
- Professional Documentation

---

# Features

1. User Registration
2. User Login
3. JWT Authentication
4. Create Tasks
5. Fetch Tasks
6. Update Tasks
7. Delete Tasks
8. In-memory Caching
9. MongoDB Indexing
10. Cloud Deployment
11. Environment Variable Configuration
12. Secure Password Hashing

---

# Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Render
- Postman

---

# Installation Guide

## Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

## Move Into Project Folder

```bash
cd task-management-api
```

## Install Dependencies

```bash
npm install
```

## Create .env File

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

## Run Server

```bash
npm run dev
```

---

# Environment Variables

| Variable | Description |
|---|---|
| PORT | Port number for server |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT |

---

# API Documentation

---

## Register User

### Endpoint

```http
POST /api/auth/register
```

### Request Body

```json
{
  "name": "Anurag",
  "email": "anurag@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "message": "User registered successfully"
}
```

---

## Login User

### Endpoint

```http
POST /api/auth/login
```

### Request Body

```json
{
  "email": "anurag@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "message": "Login successful",
  "token": "jwt_token_here"
}
```

---

## Create Task

### Endpoint

```http
POST /api/tasks
```

### Headers

```plaintext
Authorization: jwt_token
```

### Request Body

```json
{
  "title": "Complete assignment",
  "description": "Finish backend project",
  "status": "pending",
  "priority": "high"
}
```

### Response

```json
{
  "message": "Task created"
}
```

---

## Get All Tasks

### Endpoint

```http
GET /api/tasks
```

### Headers

```plaintext
Authorization: jwt_token
```

### Response

```json
{
  "source": "cache",
  "tasks": []
}
```

---

## Update Task

### Endpoint

```http
PUT /api/tasks/:id
```

### Request Body

```json
{
  "status": "completed"
}
```

### Response

```json
{
  "message": "Task updated"
}
```

---

## Delete Task

### Endpoint

```http
DELETE /api/tasks/:id
```

### Response

```json
{
  "message": "Task deleted"
}
```

---

# Performance Optimizations

## Database Indexing

Implemented:
- Unique index on email
- Index on userId
- Compound index on status + priority

## Caching

Implemented:
- In-memory caching for GET tasks endpoint
- Cache duration: 60 seconds
- Automatic cache invalidation

---

# Deployment Guide

## Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
```

## Deploy to Render

1. Open Render
2. Create Web Service
3. Connect GitHub Repository
4. Add Environment Variables
5. Deploy

---

# Testing Guide

Use Postman to test:
- Register
- Login
- Create Task
- Get Tasks
- Update Task

---

# Live Deployment URL

Add your Render deployed URL here.

---

# Author

Anurag