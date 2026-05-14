# Task API

Simple REST API built with Node.js and Express.

## Description

This project is a simple backend API for managing tasks.  
It demonstrates REST principles, CRUD operations, and basic project structure in Node.js.

## Tech Stack

- Node.js
- Express.js

## Features

- Create task
- Get all tasks
- Get task by ID
- Update task
- Delete task
- Middleware logging
- Input validation
- Modular architecture (controllers, routes, data layer)

## Project Structure

src/
  controllers/
  routes/
  data/
  app.js

## API Endpoints

### Get all tasks
GET /tasks

---

### Get task by id
GET /tasks/:id

---

### Create task
POST /tasks

Body:
{
  "title": "Learn Node.js"
}

---

### Update task
PUT /tasks/:id

Body:
{
  "title": "Updated title",
  "completed": true
}

---

### Delete task
DELETE /tasks/:id

---

## How to run

npm install  
npm run dev

Server runs on:
http://localhost:3000
