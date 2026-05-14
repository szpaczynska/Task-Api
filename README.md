# Task API

Simple REST API built with Node.js and Express.

## Features

- CRUD operations
- REST API structure
- Middleware logging
- Basic validation
- In-memory data storage

## Tech Stack

- Node.js
- Express.js

## Endpoints

### GET /tasks
Get all tasks

### GET /tasks/:id
Get task by id

### POST /tasks
Create new task

Body:
```json
{
  "title": "Task name"
}