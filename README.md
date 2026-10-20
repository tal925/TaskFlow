# TaskFlow

A full-stack task management app with a Kanban-style board. The front end is built with React, Redux Toolkit and React Hook Form; the back end is built with Node.js, Express and MongoDB.

## Features

- Kanban-style board for managing tasks
- Create, read, update and delete tasks (CRUD REST API)
- Authentication and authorization with protected access to application resources
- Task forms with structured form handling (React Hook Form)

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Front end | React, Redux Toolkit, React Hook Form |
| Back end | Node.js, Express |
| Database | MongoDB |

## Project Structure

```
TaskFlow/
├── client/   # React front end
└── server/   # Express REST API
```

## Getting Started

### Prerequisites

- Node.js
- A running MongoDB instance (local or hosted)

### Server

```bash
cd server
npm install
npm start
```

Create a `.env` file in `server/` with your own values:

```
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<your secret>
PORT=<port>
```

### Client

```bash
cd client
npm install
npm start
```

## What I Practiced

- Building a REST API with Express and connecting it to MongoDB
- Protecting routes with authentication and authorization
- Managing front-end state with Redux Toolkit
- Handling forms with React Hook Form
- Connecting a React client to a separate back-end service
