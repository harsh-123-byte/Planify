# Planify

A professional MERN stack task manager application with authentication, task creation, editing, and profile management.

## Project Overview

Planify is a full-stack task management application built with MongoDB, Express, React, and Node.js. It provides secure user authentication, task CRUD operations, and a responsive frontend interface.

## Key Features

- User signup and login with JWT-based authentication
- Create, read, update, and delete tasks
- Task status and priority management
- Protected routes for authenticated users
- User profile and session handling
- Production-ready backend static serving of React build

## Tech Stack

- Frontend
  - React
  - React Router DOM
  - Redux + Redux Thunk
  - Axios
  - React Toastify
  - Tailwind CSS
- Backend
  - Node.js
  - Express
  - MongoDB with Mongoose
  - JSON Web Tokens (JWT)
  - bcrypt for password hashing
  - CORS
  - dotenv for environment configuration
- Development
  - concurrently
  - nodemon

## Project Structure

```
Planify/
├── backend/
│   ├── app.js
│   ├── controllers/
│   │   ├── authControllers.js
│   │   ├── profileControllers.js
│   │   └── taskControllers.js
│   ├── middlewares.js/
│   │   └── index.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── profileRoutes.js
│   │   └── taskRoutes.js
│   └── utils/
│       ├── token.js
│       └── validation.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── redux/
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
└── package.json
```

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Planify
   ```

2. Install dependencies for root, frontend, and backend:
   ```bash
   npm run install-all
   ```

3. Create a `.env` file inside the `backend/` folder with at least:
   ```env
   MONGODB_URL=<your-mongodb-connection-string>
   PORT=5000
   ```

## Running the Application

### Development Mode

Run both client and server together:
```bash
npm run dev
```

This will start:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Frontend Only

```bash
npm run dev-client
```

### Backend Only

```bash
npm run dev-server
```

### Production Build

Build the frontend and prepare backend dependencies:
```bash
npm run build
```

Start the production backend server:
```bash
npm start
```

## Backend API Routes

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Authenticate user and return token
- `GET /api/profile` - Fetch current user profile
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update an existing task
- `DELETE /api/tasks/:id` - Delete a task

## Environment Variables

- `MONGODB_URL` - MongoDB connection URI
- `PORT` - Backend port (default: `5000`)
- `NODE_ENV` - Use `production` to enable static file serving for frontend

## Further Improvements

- Add pagination and task filtering
- Support task labels, due dates, and reminders
- Improve profile editing and user settings
- Add email verification and password reset flows
- Add role-based authorization
- Add automated tests for backend and frontend
- Add containerization with Docker for easier deployment
- Improve UI/UX and mobile responsiveness further

## Tools and Technologies Used

- Visual Studio Code
- Node.js and npm
- MongoDB / Atlas
- React, Redux, and React Router
- Express.js
- Tailwind CSS
- Axios
- JSON Web Tokens
- bcrypt
- nodemon
- concurrently
- dotenv
- CORS

## Notes

- The frontend is configured to proxy API requests to `http://127.0.0.1:5000`
- In production, the backend serves the built React frontend from `frontend/build`

---

Created to provide a clear, maintainable starting point for Planify and to make future development and deployment straightforward.