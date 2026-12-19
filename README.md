# ExpressJS Lightweight Microservice

A lightweight REST API microservice built using Express.js, Node.js, JavaScript, MongoDB, and Mongoose.


# Project Overview

The project `task-management-service` demonstrates REST API development, modern JavaScript concepts, validation, logging, exception handling, testing, security, layered architecture, and microservice best practices.

- Project: `task-management-service`
- API Style: REST
- Database: MongoDB
- Architecture: Layered Architecture

### Key features:

- CRUD REST APIs.
- Search, filtering, sorting, and pagination.
- Single flexible search API.
- MongoDB persistence using Mongoose.
- Request validation using Joi.
- Centralized exception handling.
- Structured logging using Pino.
- HTTP request/response logging using pino-http.
- Correlation ID for request tracing.
- Security headers using Helmet.
- Health-check API.
- Graceful shutdown.
- Unit tests using Jest.
- Integration tests using Supertest.
- Separate database for integration tests.
- Proper HTTP status codes and API responses.
- Modern asynchronous JavaScript using `async/await` and Promises.

### Architecture

```
Client
  |
  v
Routes
  |
  v
Middleware
  |
  v
Controller
  |
  v
Service
  |
  v
Repository
  |
  v
Mongoose
  |
  v
MongoDB
```

Layer responsibilities:

- Routes → Define REST API endpoints.
- Middleware → Validation, logging, security, correlation ID, and error handling.
- Controller → Handle HTTP requests and responses.
- Service → Application and business logic.
- Repository → MongoDB operations.
- Model → Mongoose schema and model.
- Validator → Joi validation schemas.
- Config → Database, environment, and logger configuration.
- Utils → Common response, error, and async utilities.

### Request Flow

```
HTTP Request
     |
     v
  Helmet
     |
     v
JSON Parser
     |
     v
Correlation ID
     |
     v
Request Logger
     |
     v
   Route
     |
     v
Joi Validation
     |
     v
Controller
     |
     v
  Service
     |
     v
Repository
     |
     v
 Mongoose
     |
     v
  MongoDB
```

Error flow:

```text
Application Error
      |
      v
Error Middleware
      |
      v
Standard Error Response
```

### Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| Joi | Request/input validation |
| dotenv | Environment variable configuration |
| Pino | Structured application logging |
| pino-http | HTTP request/response logging |
| Helmet | HTTP security headers |
| Jest | Unit testing |
| Supertest | API integration testing |
| Nodemon | Development auto-restart |
| cross-env | Cross-platform environment configuration |
| Thunder Client | Manual REST API testing |
| mongosh | MongoDB command-line shell |
| MongoDB Compass | MongoDB GUI |
| VS Code | IDE |

Core libraries:

```text
mongoose   → MongoDB ODM
joi        → Request/input validation
dotenv     → Environment variable configuration
pino       → Structured application logging
pino-http  → HTTP request/response logging
helmet     → HTTP security headers
```

### Project Structure

```text
task-management-service/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── environment.js
│   │   └── logger.js
│   │
│   ├── controllers/
│   │   └── task.controller.js
│   │
│   ├── middleware/
│   │   ├── correlation-id.middleware.js
│   │   ├── error.middleware.js
│   │   ├── not-found.middleware.js
│   │   ├── request-logger.middleware.js
│   │   └── validate.middleware.js
│   │
│   ├── models/
│   │   └── task.model.js
│   │
│   ├── repositories/
│   │   └── task.repository.js
│   │
│   ├── routes/
│   │   ├── health.routes.js
│   │   └── task.routes.js
│   │
│   ├── services/
│   │   └── task.service.js
│   │
│   ├── utils/
│   │   ├── api-response.js
│   │   ├── app-error.js
│   │   └── async-handler.js
│   │
│   ├── validators/
│   │   └── task.validator.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── integration/
│   │   └── task.api.test.js
│   └── units/
│       └── task.service.test.js
│
├── .env
├── .env.example
├── .env.test
├── .gitignore
├── package.json
└── package-lock.json
```


# JavaScript

### JavaScript Overview

JavaScript is the programming language used to build this microservice.

Modern JavaScript concepts used in the project:

- ES Modules.
- `import` and `export`.
- `const` and `let`.
- Arrow functions.
- Object destructuring.
- Template literals.
- Computed properties.
- Classes.
- Custom error classes.
- Higher-order functions.
- Promises.
- Asynchronous programming.
- `async/await`.
- `Promise.all()`.

### Asynchronous Programming

JavaScript and Node.js support asynchronous programming, which is important for operations that take time to complete.

Examples:

- Database queries.
- External API calls.
- File operations.
- Network operations.

The important concept is:

```text
Request
   |
   v
Start Database Operation
   |
   +-------- Node.js can handle other work
   |
   v
Database Result Available
   |
   v
Continue Request Processing
```

- Node.js does not block the event-loop thread while waiting for asynchronous I/O such as MongoDB.
- The server can continue processing other requests while the database operation is in progress.
- When the operation completes, JavaScript continues processing the result.
- This makes Node.js suitable for I/O-intensive REST APIs and microservices.

**1) Promise**

A Promise represents the future result of an asynchronous operation.

A Promise can be:

- `pending` → Operation is still running.
- `fulfilled` → Operation completed successfully.
- `rejected` → Operation failed.

Example:

```javascript
taskRepository.findTaskById(id);
```

The MongoDB operation returns a Promise.

Simple flow:

```text
MongoDB Operation
       |
       v
    Promise
     /   \
    v     v
Success  Failure
  |        |
 Task     Error
```

**2) async**

The `async` keyword marks a function as asynchronous.

Example:

```javascript
const getTaskById = async (id) => {
  // asynchronous code
};
```

Important points:

- `async` is written before the function.
- An `async` function always returns a Promise.
- `await` can be used inside an `async` function.

**3) await**

`await` waits for a Promise to complete before continuing the current async function.

Example:

```javascript
const task = await taskRepository.findTaskById(id);
```

Simple flow:

```text
Call MongoDB
     |
     v
await Promise
     |
     +------ Current async function waits
     |
     +------ Node.js event-loop thread is NOT blocked
     |
     +------ Other requests can continue
     |
     v
MongoDB Responds
     |
     v
Continue Function
```

Complete example from the service layer:

```javascript
const getTaskById = async (id) => {
  const task = await taskRepository.findTaskById(id);

  if (!task) {
    throw new AppError('Task not found', 404, 'TASK_NOT_FOUND');
  }

  return task;
};
```

Here:

- `async` → Makes `getTaskById()` an asynchronous function.
- `findTaskById()` → Starts the MongoDB operation.
- `await` → Waits for the MongoDB Promise inside this function.
- The Node.js event-loop thread is not blocked while waiting for MongoDB.
- Other HTTP requests can continue to be processed.
- `task` → Receives the result when MongoDB completes.
- `throw` → Throws an error if the task is not found.
- `return` → Returns the task when found.

In simple terms:

```text
await = Wait for this result,
        but don't block Node.js from handling other asynchronous work.
```

**4) Promise.all()**

`Promise.all()` runs multiple independent asynchronous operations concurrently and waits for all of them to complete.

Without `Promise.all()`:

```javascript
const tasks = await Task.find(filter);
const total = await Task.countDocuments(filter);
```

Execution:

```text
Find Tasks
    |
    v
Wait for Result
    |
    v
Count Tasks
    |
    v
Wait for Result
```

The second operation starts only after the first operation completes.

With `Promise.all()`:

```javascript
const [tasks, total] = await Promise.all([
  Task.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .lean(),

  Task.countDocuments(filter),
]);
```

Execution:

```text
             Promise.all()
             /           \
            v             v
      Find Tasks      Count Tasks
            |             |
            v             v
         Result         Result
             \           /
              v         v
                Continue
```

Benefits:

- Independent operations start concurrently.
- One query does not unnecessarily wait for the other.
- Can reduce overall response time.
- Useful when operations do not depend on each other's results.

In this project:

- `Task.find()` → Gets tasks for the requested page.
- `Task.countDocuments()` → Gets the total number of matching tasks.
- Both queries use the same filter.
- Both queries are independent.
- `Promise.all()` executes them concurrently.
- Results are used to build the pagination response.

### ES Modules

The project uses modern JavaScript ES Modules.

`package.json` contains:

```
"type": "module"
```

This lets us use:

```javascript
import express from 'express';

export default app;
```

Instead of CommonJS:

```javascript
const express = require('express');
module.exports = app;
```

Benefits:

- Modern JavaScript module system.
- Standard `import` and `export` syntax.
- Clear module dependencies.
- Supported by modern Node.js.


# Express.js

### Express.js Overview

Express.js is a lightweight Node.js framework used for building web applications and REST APIs.

Features:

- Simple REST API development.
- Routing.
- Middleware.
- HTTP request/response handling.
- JSON processing.
- Error-handling middleware.
- Easy third-party library integration.
- Flexible project structure.

Common use cases:

- REST APIs.
- Microservices.
- Backend services.
- Web applications.
- Backend-for-frontend services.

When to use:

- Lightweight APIs are required.
- Fast API development is required.
- Flexible architecture is preferred.
- Node.js and JavaScript are used for backend development.

### Why Express.js is Lightweight

- Small framework core.
- Minimal built-in features.
- 👉 **Add only the libraries required by the application**, unlike opinionated frameworks such as Spring Boot that provide more built-in conventions and features.
- Simple routing.
- Middleware-based architecture.
- No mandatory application structure.
- No large dependency stack required.
- Easy to create small REST API services.
- Gives developers flexibility in choosing libraries and architecture.

### Node.js Server and Port

- Express.js runs on Node.js.
- Node.js provides the underlying HTTP server.
- Express simplifies routing and HTTP request/response handling.
- Application starts using `app.listen()`.
- Port is configured using environment variables.
- This project uses port `3000`.

```env
PORT=3000
```

Application URL:

```text
http://localhost:3000
```

The port can be changed without modifying application code:

```env
PORT=8080
```

### Routing

Routes map incoming HTTP requests to the appropriate controller.

Example:

```text
GET /api/v1/tasks/:id
```

Request flow:

```text
Client
  |
  v
app.js
  |
  | matches /api/v1/tasks
  v
task.routes.js
  |
  | matches GET /:id
  v
Validation Middleware
  |
  v
Controller
  |
  v
Service
  |
  v
Repository
  |
  v
Mongoose → MongoDB
```

Route registration in `src/app.js`:

```javascript
app.use('/api/v1/tasks', taskRoutes);
```

Route mapping in `src/routes/task.routes.js`:

```javascript
router.get('/:id', validate(taskIdSchema), getTaskById);
```

* `app.js` → Forwards `/api/v1/tasks` requests to `taskRoutes`.
* `task.routes.js` → Matches HTTP method/path and calls validation.
* Validation → Validates input and calls the controller.
* Controller → Handles HTTP request/response and calls the service.
* Service → Executes application logic and calls the repository.
* Repository → Uses Mongoose to access MongoDB.
* Result returns back through the layers to the client.

API versioning:

* `/api/v1` → Current API version.
* `/api/v2` → Can be introduced later without breaking `/api/v1`.

### Middleware

Middleware executes during the Express request/response lifecycle.

Simple flow:

```text
Request
   |
   v
Middleware
   |
   v
Route
   |
   v
Controller
   |
   v
Response
```

Middleware used in this project:

- `express.json()` → Parse JSON request body.
- `helmet()` → Add HTTP security headers.
- `correlationId` → Generate/propagate correlation ID.
- `requestLogger` → Log HTTP requests and responses.
- `validate` → Validate requests using Joi.
- `notFoundHandler` → Handle unknown routes.
- `errorHandler` → Handle application errors.

Example:

```javascript
app.use(helmet());
app.use(express.json({ limit: '10kb' }));

app.use(correlationId);
app.use(requestLogger);
```

- Middleware order is important.
- Express executes middleware in registration order.
- Each middleware can process the request and pass it to the next middleware using `next()`.

### Joi Request Validation

Joi validates incoming requests before they reach the controller.

Validation covers:

- Request body.
- Path parameters.
- Query parameters.
- Required fields.
- Task status.
- Task priority.
- MongoDB ObjectId.
- Pagination parameters.
- Sorting fields.
- Sorting direction.

Invalid input returns:

```text
400 Bad Request
```

Express 5 treats `req.query` as a getter, so validated query parameters are stored separately:

```javascript
req.validatedQuery = value;
```

Controller:

```javascript
const result = await taskService.getTasks(req.validatedQuery);
```

### Exception Handling

Centralized exception handling keeps error handling consistent across APIs.

Components:

- `AppError` → Custom application error.
- `asyncHandler` → Forwards asynchronous errors.
- `notFoundHandler` → Handles unknown routes.
- `errorHandler` → Generates standard error responses.

Application error codes:

```text
TASK_NOT_FOUND
VALIDATION_ERROR
ROUTE_NOT_FOUND
INTERNAL_SERVER_ERROR
```

Unexpected errors:

- Return `500 Internal Server Error`.
- Are logged internally.
- Do not expose stack traces to API clients.

### Logging

Pino is used for structured application logging.

Pino logs:

- MongoDB connection.
- Application startup.
- Application shutdown.
- Unexpected application errors.

`pino-http` is used for HTTP request/response logging.

It logs:

- HTTP method.
- Request URL.
- Response status.
- Response time.

### Correlation ID

Every request has a correlation ID.

Header:

```text
X-Correlation-Id
```

Behavior:

- Uses client-provided correlation ID when available.
- Generates a UUID when the header is missing.
- Adds the same ID to the response.
- Includes the ID in application logging.
- Helps trace requests in a microservice environment.

```javascript
const id =
  req.headers['x-correlation-id'] || randomUUID();

req.id = id;

res.setHeader('X-Correlation-Id', id);
```

### Security

Helmet adds common HTTP security headers:

```javascript
app.use(helmet());
```

Express identification is disabled:

```javascript
app.disable('x-powered-by');
```

JSON request size is limited:

```javascript
app.use(express.json({ limit: '10kb' }));
```

Benefits:

- Adds common HTTP security headers.
- Hides Express identification.
- Limits unnecessarily large JSON request bodies.

### Health Check

Health API:

```text
GET /health
```

Purpose:

- Verify service availability.
- Application monitoring.
- Container health checks.
- Load balancer health checks.
- Kubernetes health checks.

### Graceful Shutdown

Graceful shutdown is implemented in:

```text
src/server.js
```

Signals handled:

```text
SIGINT
SIGTERM
```

Shutdown flow:

```text
Shutdown Signal
      |
      v
Stop HTTP Server
      |
      v
Close MongoDB Connection
      |
      v
Exit Application
```

Benefits:

- Stops accepting new requests.
- Closes MongoDB connection.
- Releases application resources.
- Exits the Node.js process cleanly.


# MongoDB

### MongoDB Overview

MongoDB is the NoSQL database used by this project `task-management-service`.

- Document-oriented NoSQL database.
- Stores data as BSON documents.
- Flexible schema.
- Works well with JavaScript and Node.js applications.
- Integrates easily with Express.js using Mongoose.
- Suitable for lightweight REST APIs and microservices.

This project uses:

```text
Database       → taskdb
Collection     → tasks
Test Database  → taskdb_test
```

### Mongoose

Mongoose is the MongoDB Object Data Modeling (ODM) library used by the application.

Purpose:

- Connect Node.js with MongoDB.
- Define schemas and models.
- Perform CRUD operations.
- Validate document structure.
- Execute queries.
- Support sorting and pagination.
- Provide timestamps and other model features.

Application flow:

```text
Express.js
    |
    v
Repository
    |
    v
Mongoose
    |
    v
MongoDB
```

The Task model is defined in:

```text
src/models/task.model.js
```

### MongoDB Tools

`mongod`

- MongoDB database server process.
- Runs the MongoDB database service.
- Accepts database connections from applications and clients.

`mongosh`

- MongoDB command-line shell.
- Used to execute MongoDB commands.
- Useful for creating databases, inserting records, querying data, and troubleshooting.

Start the shell:

```bash
mongosh
```

`MongoDB Compass`

- Graphical interface for MongoDB.
- View databases and collections.
- Browse and edit documents.
- Run queries and filters.
- Useful during development and testing.

### MongoDB Connection

Development database:

```env
MONGODB_URI=mongodb://localhost:27017/taskdb
```

Test database:

```env
MONGODB_URI=mongodb://localhost:27017/taskdb_test
```

Mongoose connects to MongoDB using:

```javascript
await mongoose.connect(environment.mongodbUri);
```

### MongoDB Commands

| Command | Purpose |
|---|---|
| `mongosh` | Start MongoDB shell |
| `show dbs` | List databases |
| `use taskdb` | Switch to or create `taskdb` |
| `db` | Show current database |
| `show collections` | List collections |
| `db.tasks.find()` | Find all tasks |
| `db.tasks.findOne()` | Find one task |
| `db.tasks.countDocuments()` | Count tasks |
| `db.tasks.deleteMany({})` | Delete all tasks |
| `db.tasks.drop()` | Drop tasks collection |
| `db.dropDatabase()` | Drop current database |

### Create Development Database

Start MongoDB shell:

```bash
mongosh
```

Switch to the application database:

```javascript
use taskdb
```

MongoDB creates the database when data is first inserted.

### Create Sample Data

Sample data needs to be created in the `taskdb` database for testing the REST APIs.

```text
Database   → taskdb
Collection → tasks
Records    → 10 sample tasks
```

The complete sample data script is available under: **"How to Run This Microservice → Step 4: Create DB and Sample Data"**

### Verify Sample Data

Find all tasks:

```javascript
db.tasks.find()
```

Display formatted results:

```javascript
db.tasks.find().pretty()
```

Count tasks:

```javascript
db.tasks.countDocuments()
```

Expected:

```text
10
```

### Test Database (No Sample Data Required)

Integration tests use a separate MongoDB database:

```text
taskdb_test
```

Configuration is stored in:

```text
.env.test
```

Example:

```env
NODE_ENV=test
PORT=3001
MONGODB_URI=mongodb://localhost:27017/taskdb_test
LOG_LEVEL=silent
```

Purpose:

- Keeps development data separate from test data.
- Integration tests can create and delete records safely.
- 👉 Test sample data is created and cleaned automatically by the integration tests. No manual sample data insertion is required in `taskdb_test`.
- Prevents tests from modifying `taskdb`.
- Provides isolated and repeatable API tests.


# Thunder (API) Client

Thunder Client can be used from VS Code to manually test all REST APIs.

Recommended testing:

- Create task.
- Get all tasks.
- Get task by ID.
- PUT full update.
- PATCH partial update.
- Delete task.
- Search.
- Filter.
- Sort.
- Pagination.
- Invalid request validation.
- Not-found scenarios.
- Health check.

Example URL:

```text
http://localhost:3000/api/v1/tasks
```

For POST, PUT, and PATCH requests:

```text
Content-Type: application/json
```

Correlation ID can optionally be provided:

```text
X-Correlation-Id: task-request-1001
```

If it is not provided, the application automatically generates a UUID.

👉 A ready-to-use **`postman_collection.json`** is also available in the project root. Import it into Postman to test all APIs. Although Thunder Client can also be used, **Postman is recommended** because the complete API collection is included with this project.


# Unit & Integration Testing with Code Coverage

The project includes unit tests, integration tests, and code coverage using Jest and Supertest.

### Unit Testing

Unit tests verify individual components independently.

- Test the service layer independently.
- Repository layer is mocked using Jest.
- Do not require MongoDB.
- Test business/application behavior.
- Test success and not-found scenarios.

Implemented in:

```text
tests/unit/task.service.test.js
```

Run:

```bash
npm test
```

### Integration Testing

Integration tests verify multiple application components working together.

- Test REST APIs using Supertest.
- Test Express routes and middleware.
- Use a real MongoDB test database.
- Test CRUD operations.
- Test search, filtering, sorting, and pagination.
- Test Joi validation.
- Test HTTP status codes.
- Test error responses.
- Test unknown routes.

Implemented in:

```text
tests/integration/task.api.test.js
```

A separate database is used for integration tests:

```text
Development Database → taskdb
Test Database        → taskdb_test
```

Test configuration:

```text
.env.test
```

```env
NODE_ENV=test
PORT=3001
MONGODB_URI=mongodb://localhost:27017/taskdb_test
LOG_LEVEL=silent
```

Benefits:

- Keeps development and test data separate.
- Tests can safely create and delete records.
- Integration tests do not modify `taskdb`.
- Tests remain isolated and repeatable.

Run:

```bash
npm test
```

### Code Coverage

Code coverage shows how much application code is executed by automated tests.

- Helps identify untested code.
- Measures statement, function, and line coverage.
- Covers service logic, REST APIs, validation, and error scenarios.

Run:

```bash
npm run test:coverage
```

Current results:

```text
Test Suites : 2 passed
Tests       : 21 passed
Statements  : 97.54%
Functions   : 96.15%
Lines       : 97.54%
```

Coverage includes:

- Service layer.
- REST API endpoints.
- CRUD operations.
- Search, filtering, sorting, and pagination.
- Joi validation.
- Exception handling.
- Not-found scenarios.


# How to Create an Express.js Microservice from Scratch

Step 1: Create the microservice:

```bash
mkdir expressjs-lightweight-microservice
cd expressjs-lightweight-microservice

mkdir task-management-service
cd task-management-service

npm init -y
```

Step 2: Install Express.js:

```bash
npm install express
```

Step 3: Install application dependencies:

```bash
npm install mongoose joi dotenv pino pino-http helmet
```

Purpose:

```text
express    → REST API framework
mongoose   → MongoDB ODM
joi        → Request/input validation
dotenv     → Environment variable configuration
pino       → Structured application logging
pino-http  → HTTP request/response logging
helmet     → HTTP security headers
```

Step 4: Install development and testing dependencies:

```bash
npm install --save-dev nodemon jest supertest cross-env
```

Purpose:

```text
nodemon    → Automatically restart application during development
jest       → Unit testing
supertest  → REST API integration testing
cross-env  → Cross-platform environment configuration
```

Step 5: Enable ES Modules in `package.json`:

```
"type": "module"
```

Step 6: Configure npm scripts:

```
"scripts": {
  "start": "node src/server.js",
  "dev": "nodemon src/server.js",
  "test": "cross-env NODE_ENV=test NODE_OPTIONS=--experimental-vm-modules jest",
  "test:watch": "cross-env NODE_ENV=test NODE_OPTIONS=--experimental-vm-modules jest --watch",
  "test:coverage": "cross-env NODE_ENV=test NODE_OPTIONS=--experimental-vm-modules jest --coverage"
}
```

Step 7: Configure development environment:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/taskdb
```

Step 8: Configure test environment:

```env
NODE_ENV=test
PORT=3001
MONGODB_URI=mongodb://localhost:27017/taskdb_test
LOG_LEVEL=silent
```

> After the initial setup, the application structure, REST APIs, middleware, validation, exception handling, logging, security, database integration, and testing were implemented as described in the sections above.

# How to Run This Microservice

Step 1: Clone the repository:

```bash
git clone https://github.com/SirajChaudhary/expressjs-lightweight-microservice.git

cd expressjs-lightweight-microservice/task-management-service
```

Step 2: Install dependencies:

```bash
npm install
```

Step 3: Configure MongoDB:

Configure `.env`:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/taskdb
```

Step 4: Create DB and sample data:

```bash
On mongosh shell:

use taskdb

db.tasks.insertMany([
  {
    title: "Build Express REST API",
    description: "Create REST APIs using Express.js",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: new Date("2026-08-10")
  },
    {
        title: "Configure MongoDB",
        description: "Configure MongoDB database using Mongoose",
        status: "COMPLETED",
        priority: "HIGH",
        dueDate: new Date("2026-08-05")
    },
    {
        title: "Write Unit Tests",
        description: "Create unit tests for task service",
        status: "PENDING",
        priority: "MEDIUM",
        dueDate: new Date("2026-08-15")
    },
    {
        title: "Implement Validation",
        description: "Validate REST API requests using Joi",
        status: "COMPLETED",
        priority: "MEDIUM",
        dueDate: new Date("2026-08-07")
    },
    {
        title: "Add API Logging",
        description: "Implement structured logging using Pino",
        status: "IN_PROGRESS",
        priority: "LOW",
        dueDate: new Date("2026-08-12")
    },
    {
        title: "Create Search API",
        description: "Implement task search functionality",
        status: "PENDING",
        priority: "HIGH",
        dueDate: new Date("2026-08-18")
    },
    {
        title: "Implement Pagination",
        description: "Add pagination to task search API",
        status: "PENDING",
        priority: "MEDIUM",
        dueDate: new Date("2026-08-20")
    },
    {
        title: "Implement Sorting",
        description: "Add dynamic sorting to task API",
        status: "IN_PROGRESS",
        priority: "LOW",
        dueDate: new Date("2026-08-22")
    },
    {
        title: "Handle API Errors",
        description: "Implement centralized Express error handling",
        status: "COMPLETED",
        priority: "HIGH",
        dueDate: new Date("2026-08-08")
    },
    {
        title: "Create API Documentation",
        description: "Document task management REST APIs",
        status: "PENDING",
        priority: "LOW",
        dueDate: new Date("2026-08-25")
    }
])
```

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/24b99296-f287-4fb1-b196-cc820660ae2c" />
<br /><br />

Step 5: Start the application:

```bash
npm start
```

👉 For development with automatic restart:

```bash
npm run dev
```

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/300a2b0d-0333-4094-b4e9-d35914abac74" />
<br />

Step 6: Run unit and integration tests:

```bash
npm test
```

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/9489cbc6-3fdf-426b-82c6-fe712d995576" />
<br />

Step 7: Run test coverage:

```bash
npm run test:coverage
```
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/2b4a5530-5597-47a4-baae-718c84f27fc3" />
<br />

# Running the APIs

The APIs support CRUD, search, filtering, sorting, pagination, validation, standard responses, and proper HTTP status codes.

### CRUD APIs

```text
POST    /api/v1/tasks       → Create Task
GET     /api/v1/tasks       → Get All Tasks
GET     /api/v1/tasks/:id   → Get Task by ID
PUT     /api/v1/tasks/:id   → Full Update
PATCH   /api/v1/tasks/:id   → Partial Update
DELETE  /api/v1/tasks/:id   → Delete Task
```
Following are snapshots of these CRUD APIs
<br /><br />
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/10dc4036-1644-4d2a-9b0c-c23209c8538e" />
<br /><br />
💡 If you notice an X-Correlation-Id header in the API response in the diagram below, it is generated by our custom correlationId middleware for request tracing. If the client provides the header, the same value is reused; otherwise, a new UUID is generated and returned in the response.
<br /><br />
Security headers such as Content-Security-Policy, X-Content-Type-Options, and X-Frame-Options are automatically added by the helmet middleware to improve HTTP security. The X-Powered-By header is also disabled to avoid exposing Express.js information.
<br /><br />
Standard headers such as Content-Type, Content-Length, ETag, and Date are automatically managed by Express.js/Node.js as part of HTTP request and response handling.
<br /><br />
<img width="3840" height="1144" alt="image" src="https://github.com/user-attachments/assets/45499b81-91d7-4500-a891-a24103f91152" />
<br /><br />
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/e13f9fd1-f601-4a61-b3d1-29364e10e4e3" />
<br /><br />
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/43e0f4b9-ab30-496b-b17d-7e51776379ca" />
<br /><br />
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/59321f29-73b5-40e8-8eb0-bebf09f9fc49" />
<br /><br />
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/a42acf2f-cef4-4bcb-919e-8b561d3c251c" />
<br /><br />
<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/b46a3af6-4f81-4157-b74b-8b3ddbf434f0" />
<br />

### Search APIs

```text
GET /api/v1/tasks?search=Express
GET /api/v1/tasks?search=API
```

- Searches task title or description.
- Search is case-insensitive.

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/8574dc02-461d-4ed8-ac33-b1cbb11d0450" />
<br />

### Filter APIs

```text
GET /api/v1/tasks?status=PENDING
GET /api/v1/tasks?priority=HIGH
GET /api/v1/tasks?status=PENDING&priority=HIGH
GET /api/v1/tasks?search=API&status=PENDING
```

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/c29fc3a9-2265-4b8b-89b9-c863d8bfe91f" />
<br />

### Sorting APIs

```text
GET /api/v1/tasks?sortBy=createdAt&sortOrder=desc
GET /api/v1/tasks?sortBy=dueDate&sortOrder=asc
GET /api/v1/tasks?sortBy=title&sortOrder=asc
GET /api/v1/tasks?sortBy=title&sortOrder=desc
```

- Sort fields: `title`, `status`, `priority`, `dueDate`, `createdAt`, `updatedAt`.
- Sort order: `asc` or `desc`.

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/e161bcd3-f279-497a-98bc-939ff314ffdf" />
<br />

### Pagination APIs

```text
GET /api/v1/tasks?page=1&limit=5
GET /api/v1/tasks?page=2&limit=5
GET /api/v1/tasks?page=1&limit=3
```

- Default page: `1`.
- Default limit: `10`.
- Maximum limit: `100`.

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/82a93a09-74a3-42b6-aeba-191e43a7386d" />
<br />

### Combined Search API

The same API supports search, filtering, sorting, and pagination together:

```text
GET /api/v1/tasks?search=API&status=PENDING&priority=HIGH&page=1&limit=5&sortBy=dueDate&sortOrder=asc
```

This demonstrates:

- Search and multiple filters.
- Dynamic sorting and pagination.
- Joi query validation.
- MongoDB dynamic queries.
- JavaScript object destructuring and computed properties.
- `async/await` and `Promise.all()`.

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/0322e43a-b351-4573-b3de-f78c38317b22" />
<br />

### Health API

```text
GET /health
```

- Verifies that the microservice is running.

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/30223ac7-1eed-4d7e-b8b1-326f41935809" />
<br />

### Error Response

Standard error:

```json
{
  "success": false,
  "error": {
    "code": "TASK_NOT_FOUND",
    "message": "Task not found"
  }
}
```

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/1abcc97a-c258-4832-852f-9c3a6d365d51" />
<br />

Validation error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request"
  }
}
```

<img width="3840" height="2160" alt="image" src="https://github.com/user-attachments/assets/d887013c-af3a-498b-9b40-d3f2ffe37995" />
<br />

### HTTP Status Codes

| Status Code | Purpose |
|---|---|
| `200 OK` | Successful GET, PUT, or PATCH |
| `201 Created` | Task created successfully |
| `204 No Content` | Task deleted successfully |
| `400 Bad Request` | Request validation failed |
| `404 Not Found` | Task or route not found |
| `500 Internal Server Error` | Unexpected server error |

# Application Startup & Shutdown Flow

### Startup

Application startup flow:

```text
npm start
    |
    v
src/server.js
    |
    v
Load Environment
    |
    v
Connect MongoDB
    |
    v
Start Express Server
    |
    v
Port 3000
```

Expected startup logs:

```text
MongoDB connected successfully
Task Management Service running on port 3000
```

### Graceful Shutdown

Graceful shutdown is configured in:

```text
src/server.js
```

Stop the application using:

```text
Ctrl+C
```

This generates `SIGINT`.

The application then:

```text
Receives SIGINT/SIGTERM
        |
        v
Stops HTTP Server
        |
        v
Closes MongoDB Connection
        |
        v
Exits Application
```

Expected logs:

```text
SIGINT received. Shutting down gracefully
MongoDB connection closed
Application shutdown completed
```


# Useful npm Commands

| Command | Purpose |
|---|---|
| `npm install` | Install project dependencies |
| `npm start` | Start the application |
| `npm run dev` | Start using Nodemon |
| `npm test` | Run unit and integration tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests and generate coverage report |


# License

Free software, [Siraj Chaudhary](https://www.linkedin.com/in/sirajchaudhary/)
