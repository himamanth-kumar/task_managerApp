# TaskFlow – Task Management Application

A full-stack task management application built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**.

TaskFlow helps users organize, manage, track, and prioritize their tasks through a simple and responsive interface. It provides RESTful APIs for task operations, MongoDB for persistent data storage, and a React frontend for interacting with the application.

The project focuses on clean architecture, maintainable code, API validation, error handling, and automated testing.

---

## Features

### 1. Task Management
- Create new tasks.
- View all available tasks.
- View individual task details.
- Update existing tasks.
- Delete tasks.
- Track task completion status.

### 2. Search and Filtering
- Search tasks by title.
- Filter tasks by status.
- Filter tasks by priority.
- Sort tasks by creation date.
- Paginate task results.

### 3. Backend
- RESTful API architecture.
- MongoDB integration using Mongoose.
- Input validation using Joi.
- Centralized error handling.
- Consistent API responses.
- Modular and layered architecture.

### 4. Frontend
- React-based user interface.
- Reusable components.
- API integration.
- Form validation.
- Loading and error states.
- Responsive design.

### 5. Testing
- Unit testing using Jest.
- API integration testing using Supertest.
- Validation and error scenario testing.
- Database operation testing.
- Code coverage reporting.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | JavaScript runtime |
| Express.js | Backend REST API |
| MongoDB | Database |
| Mongoose | Database object modeling |
| JavaScript | Programming language |
| Joi | Request validation |
| Jest | Automated testing |
| Supertest | API integration testing |
| Pino | Application logging |
| Helmet | Security middleware |
| Git & GitHub | Version control |

---

## Application Architecture

The application follows a **modular, layered architecture** to maintain separation of concerns and simplify future maintenance.

### Backend Architecture

```text
          Client (React)
                |
                v
          Express Routes
                |
                v
            Middleware
                |
                v
           Controllers
                |
                v
             Services
                |
                v
           Repositories
                |
                v
          Mongoose Models
                |
                v
             MongoDB
```

### Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define REST API endpoints |
| Middleware | Validation, logging, and error handling |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Repositories | Manage database operations |
| Models | Define MongoDB schemas |
| Validators | Validate incoming requests |

---

## Project Structure

```text
TaskFlow/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   │
│   └── package.json
│
├── docs/
│   ├── screenshots/
│   └── testing.md
│
├── .gitignore
└── README.md
```

---

## REST API Endpoints

**Base URL:**

```text
http://localhost:3000/api/v1/tasks
```

### Task Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/tasks` | Create a task |
| GET | `/api/v1/tasks` | Retrieve all tasks |
| GET | `/api/v1/tasks/:id` | Retrieve a task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| PATCH | `/api/v1/tasks/:id` | Partially update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |
| GET | `/health` | Application health check |

### Query Parameters

The task listing endpoint supports the following query parameters:

| Parameter | Description |
|---|---|
| `search` | Search tasks by title |
| `status` | Filter by task status |
| `priority` | Filter by priority |
| `page` | Page number |
| `limit` | Number of results |
| `sortBy` | Sorting field |
| `sortOrder` | Ascending or descending |

**Example Request:**

```http
GET /api/v1/tasks?search=API&status=PENDING&priority=HIGH&page=1&limit=10
```

---

## Validation and Error Handling

The backend validates incoming requests before processing them.

### Validation Covers
- Required fields.
- Invalid input types.
- Empty task titles.
- Invalid task status.
- Invalid priority values.
- Invalid MongoDB IDs.

A centralized error-handling middleware provides consistent error responses.

### Example Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request"
  }
}
```

---

## Testing and Debugging

Testing is an important part of the development process.

### Unit Testing

Jest is used to test individual business logic components independently.

**Test scenarios include:**
- Successful task creation.
- Task retrieval.
- Task updates.
- Task deletion.
- Invalid input handling.
- Business logic error scenarios.

### Integration Testing

Supertest is used to test REST API endpoints.

**Test scenarios include:**
- POST request validation.
- GET endpoint responses.
- PUT and PATCH operations.
- DELETE operations.
- Invalid resource IDs.
- Non-existing resources.
- Database operations.
- Error response validation.

### Running Tests

Run the following command inside the `server` directory:

```bash
npm test
```

### Generate Coverage Reports

```bash
npm run test:coverage
```

### Manual API Testing

API endpoints can also be tested using:
- Postman
- Thunder Client

---

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>

cd TaskFlow
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/taskflow
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

### 4. Access the Application

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |
| Health Check | http://localhost:3000/health |

---

## AI-Assisted Development – Code0

Code0, the VS Code extension provided by Frigga Cloud, was used as an AI-assisted development tool during this project.

The objective was to improve development efficiency while independently understanding, reviewing, and validating the generated code.

### Development Activities

| No. | Development Activity | How Code0 Helped | Independent Verification |
|---|---|---|---|
| 1 | Codebase Understanding | Assisted in understanding the existing project structure and identifying important components. | Reviewed the folder structure and traced the application flow. |
| 2 | REST API Development | Assisted in implementing CRUD endpoints and organizing backend logic. | Tested endpoints using Postman and verified MongoDB operations. |
| 3 | Database Integration | Assisted in implementing Mongoose models and database operations. | Verified schema validation and CRUD operations. |
| 4 | Debugging and Refactoring | Helped identify errors and suggested improvements to existing code. | Reproduced issues, checked fixes, and retested affected functionality. |
| 5 | Automated Testing | Assisted in creating unit and integration test cases. | Executed tests and reviewed assertions and test results. |

> **Note:** Update the activities above to reflect the Code0 tasks actually performed during development.

---

## Screenshots and Demonstration

Application screenshots can be added to the `docs/screenshots/` directory.

### Application Screenshots

#### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

#### Create Task

![Create Task](docs/screenshots/create-task.png)

#### Task Management

![Task Management](docs/screenshots/task-management.png)

### Demo Video

Add your application demonstration link here:

[Watch TaskFlow Demo](YOUR_DEMO_VIDEO_LINK)

---

## Known Limitations

- The application currently focuses on core task management functionality.
- Authentication and authorization are not included unless implemented.
- Additional features can be introduced as the application evolves.

> Update this section to reflect the actual limitations of the submitted version.

---

## Future Improvements

- User authentication and authorization.
- Task deadlines and reminders.
- Dashboard with task statistics.
- Improved search and filtering.
- Docker-based deployment.
- Continuous integration using GitHub Actions.

---

## Assignment Context

This project was developed as part of the **Software Developer Intern Practical Assessment at Frigga Cloud**.

The implementation focuses on:

- Full-stack MERN development.
- REST API design.
- Maintainable application architecture.
- Database integration.
- Input validation and error handling.
- Automated testing and debugging.
- Responsible AI-assisted development using Code0.

---

## License

This project is intended for educational and evaluation purposes.
