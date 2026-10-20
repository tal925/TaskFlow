# TaskFlow

A full-stack project and task management app. The front end is built with React, Redux Toolkit and React Hook Form; the back end is built with Node.js, Express and MongoDB.

## Features

- Login with a predefined user (no registration)
- Create projects with a name and description, view the project list and open a project to see its details
- Create tasks inside a project and give each task a status
- Move tasks between four statuses using color-coded buttons
- Delete tasks

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Front end | React, Redux Toolkit, React Hook Form, Vite, JavaScript |
| Back end | Node.js, Express, JavaScript |
| Database | MongoDB |

## Project Structure

```
TaskFlow/
├── client/   # React front end (Vite)
└── server/   # Express REST API
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB running locally on `127.0.0.1:27017` (the connection is defined in `server/index.js`)

### Run the server

```bash
cd server
npm install
node index.js
```

The server listens on `http://localhost:5000`.

### Run the client

In a second terminal:

```bash
cd client
npm install
npm run dev
```

The client sends requests to the API at `http://localhost:5000/api/projects`.
