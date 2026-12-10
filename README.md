
# Pro-Tasker

## Project Description

[Live Demo: Pro-Tasker](https://pro-tasker-ptmp.onrender.com)

Pro-Tasker is a full-stack project management application
developed using the MERN stack as part of the Per Scholas
AI-Native Software Engineering capstone project.

The application allows users to register, log in, and
manage their personal projects through a responsive
dashboard.

Users can create, view, update, search, and delete their
projects. Authentication and authorization ensure that
users can only access and manage their own projects.

## Features

- User registration and login
- JWT authentication using HTTP-only cookies
- Secure password hashing using bcrypt
- Protected routes
- Create, read, update, and delete projects
- Personal project dashboard
- Search projects by name or description
- Form validation and error handling
- Project deletion confirmation
- Responsive user interface
- MongoDB database integration

## Technology Stack

### Frontend

- React
- JavaScript
- Vite
- Bootstrap
- React Router
- Axios
- React Context API

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Cookie Parser
- CORS
- dotenv

### Development Tools

- Git
- GitHub
- Postman
- ESLint
- Prettier
- Visual Studio Code

## Installation and Local Setup

### Prerequisites

Before running the application, make sure you have:

- Node.js (version 24 recommended)
- npm
- Git
- MongoDB Atlas account and connection string

### Step 1: Clone the Repository

```bash
git clone https://github.com/angel-cruz/Capstone-Project.git

cd Capstone-Project
```

### Step 2: Configure the Backend

From the repository root, navigate to the backend:

```bash
cd pro-tasker/backend

npm install

cp .env.example .env
```

Update the backend `.env` file with the following
environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Generate a secure JWT secret using the following command:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Copy the generated value into `JWT_SECRET`.

Make sure your MongoDB Atlas database user and network
access are configured correctly.

### Step 3: Start the Backend

```bash
npm run dev
```

The backend will run at:

http://localhost:5000

To verify the backend and database connection, visit:

http://localhost:5000/api/health

### Step 4: Configure the Frontend

Open a second terminal from the repository root:

```bash
cd pro-tasker/frontend

npm install

cp .env.example .env
```

Update the frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

http://localhost:5173

Both the frontend and backend must be running for the
application to function correctly.

## Environment Variables

### Backend

| Variable | Description |
|----------|-------------|
| PORT | Backend server port |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret used to sign authentication tokens |
| CLIENT_URL | Allowed frontend URL |
| NODE_ENV | Application environment |

### Frontend

| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend API base URL |

Never commit actual `.env` files or sensitive credentials
to GitHub.

## API Endpoints

The base URL for the REST API is:

http://localhost:5000/api

### Authentication Endpoints

| Method | Endpoint | Description | Authentication Required |
|--------|----------|-------------|-------------------------|
| POST | /api/auth/register | Register a new user | No |
| POST | /api/auth/login | Log in and receive an authentication cookie | No |
| POST | /api/auth/logout | Clear the authentication cookie | No |
| GET | /api/auth/me | Retrieve the authenticated user's information | Yes |

### Project Endpoints

| Method | Endpoint | Description | Authentication Required |
|--------|----------|-------------|-------------------------|
| GET | /api/projects | Retrieve all projects owned by the current user | Yes |
| POST | /api/projects | Create a new project | Yes |
| GET | /api/projects/:id | Retrieve an individual project | Yes |
| PUT | /api/projects/:id | Update an existing project | Yes |
| DELETE | /api/projects/:id | Delete an existing project | Yes |

### Health Check Endpoint

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Check the API and database connection status |

## API Request Examples

### Register a User

**POST /api/auth/register**

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

### Log In

**POST /api/auth/login**

```json
{
  "email": "user@example.com",
  "password": "ExamplePassword123!"
}
```

A successful login sets an HTTP-only authentication
cookie that is used when accessing protected endpoints.

### Create a Project

**POST /api/projects**

```json
{
  "name": "Portfolio Website",
  "description": "Build a responsive portfolio website."
}
```

The backend automatically assigns project ownership
to the authenticated user.

### Update a Project

**PUT /api/projects/:id**

```json
{
  "name": "Updated Portfolio Website",
  "description": "Add new projects and improve the design."
}
```

Replace `:id` with the MongoDB ID of an existing project
owned by the authenticated user.

### Delete a Project

**DELETE /api/projects/:id**

Deletes the specified project if it belongs to the
authenticated user.

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 401 | Missing or invalid authentication |
| 404 | Resource not found or unavailable to the user |
| 409 | Resource conflict, such as duplicate email |
| 500 | Internal server error |
| 503 | Database connection unavailable |

## Security

The application implements the following security measures:

- Password hashing using bcrypt
- JWT-based authentication
- HTTP-only authentication cookies
- Protected API endpoints
- Server-side project ownership verification
- Client-side and server-side input validation
- Restricted CORS configuration
- Environment variables for sensitive information

Users cannot view, update, or delete projects belonging
to another account through the authorized project API.

## Author

**Angel Cruz**

Software Engineer | Full-Stack Developer

Per Scholas AI-Native Software Engineering Capstone

GitHub: https://github.com/angel-cruz

## Acknowledgments

- Per Scholas
- React
- Node.js
- Express.js
- MongoDB
- Bootstrap
