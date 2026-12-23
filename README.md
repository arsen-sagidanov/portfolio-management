# Portfolio Management System

## Assignment 2 – Web Application Architecture with Express

### Student Information

- **Name:** Arsen Sagidanov
- **Group:** SE-2510
---

## 1. Project Description

The Personal Portfolio Management System is a backend application developed using Node.js and Express.js.

The application manages personal professional profiles through HTTP requests.

Each profile contains:

- ID
- Name
- Email
- Professional Title
- Biography

The application supports CRUD operations:

- **Create** – create a new profile.
- **Read** – retrieve profiles.
- **Update** – update an existing profile.
- **Delete** – delete a profile.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Visual Studio Code
- Git and GitHub

## 3. Project Structure

```text
portfolio-management/
│
├── controllers/
│   └── profileController.js
│
├── middleware/
│   └── profileValidation.js
│
├── models/
│   └── profileModel.js
│
├── routes/
│   └── profileRoutes.js
│
├── app.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 4. Project Setup

### Step 1. Initialize the project

```bash
npm init -y
```

This command initializes a new Node.js project and creates `package.json`.

### Step 2. Install Express

```bash
npm install express
```

Express.js is used to create the backend server and handle HTTP requests.

### Step 3. Start the server

```bash
node server.js
```

The server runs on port 3000.

Expected terminal output:

```text
Server is running on port 3000
```

## 5. MVC Architecture

The application follows the Model-Controller-Routes architecture required by the assignment.

### 5.1 Model – profileModel.js

The Model manages profile information using a JavaScript array.

It implements the main CRUD operations.

Example:

```javascript
let profiles = [
    {
        id: 1,
        name: "Arsen",
        email: "arsen@example.com",
        professionalTitle: "Backend Developer",
        biography: "I am learning Node.js and Express."
    }
];

// Get all profiles
function getAllProfiles() {
    return profiles;
}

// Get profile by ID
function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}
```

The `profiles` array stores profile objects. The `find()` method searches for a profile by its ID.

### 5.2 Controller – profileController.js

The Controller processes HTTP requests, communicates with the Model, and sends JSON responses.

Example:

```javascript
const Profile = require('../models/profileModel');

// GET: Get all profiles
function getAllProfiles(req, res) {
    const profiles = Profile.getAllProfiles();
    res.status(200).json(profiles);
}

// GET: Get profile by ID
function getProfileById(req, res) {
    const id = Number(req.params.id);
    const profile = Profile.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }

    res.status(200).json(profile);
}
```

The Controller uses `req.params` to receive the profile ID and `res.json()` to return data to the client.

### 5.3 Routes – profileRoutes.js

Routes define the API endpoints using `express.Router()`.

Example:

```javascript
const express = require('express');
const router = express.Router();

const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/profileValidation');

router.get('/', profileController.getAllProfiles);

router.get('/:id', profileController.getProfileById);

router.post('/', validateProfile, profileController.createProfile);

router.put('/:id', validateProfile, profileController.updateProfile);

router.delete('/:id', profileController.deleteProfile);

module.exports = router;
```

Each route connects an HTTP method and URL to the corresponding Controller function.

### 5.4 Middleware – profileValidation.js

The validation Middleware checks whether required profile fields are provided and whether the email address has a valid format.

Example:

```javascript
function validateProfile(req, res, next) {
    const {
        name,
        email,
        professionalTitle,
        biography
    } = req.body || {};

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof email !== 'string' ||
        !email.trim() ||
        typeof professionalTitle !== 'string' ||
        !professionalTitle.trim() ||
        typeof biography !== 'string' ||
        !biography.trim()
    ) {
        return res.status(400).json({
            error: 'All profile fields are required'
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            error: 'Please provide a valid email address'
        });
    }

    next();
}

module.exports = validateProfile;
```

The `next()` function allows a valid request to continue to the next Middleware or Controller.

### 5.5 Application Configuration – app.js

The `app.js` file configures the Express application.

Example:

```javascript
const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

// Parse incoming JSON data
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Profile routes
app.use('/api/profiles', profileRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

// Centralized error-handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        error: statusCode === 400
            ? 'Invalid request data'
            : 'Internal server error'
    });
});

module.exports = app;
```

This file connects Middleware and Routes and provides centralized error handling.

### 5.6 Server – server.js

The `server.js` file starts the Express server.

```javascript
const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
```

The `listen()` method starts the server and allows it to receive HTTP requests on port 3000.

## 6. API Endpoints

Base URL:

```text
http://localhost:3000
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

### POST – Create a Profile

Example request body:

```json
{
    "name": "Alex",
    "email": "alex@example.com",
    "professionalTitle": "Frontend Developer",
    "biography": "I am learning JavaScript."
}
```

Expected status: `201 Created`

### PUT – Update a Profile

Example request body:

```json
{
    "name": "Alex",
    "email": "alex@example.com",
    "professionalTitle": "Full Stack Developer",
    "biography": "I am learning Node.js and Express."
}
```

Expected status: `200 OK`

## 7. Middleware and Error Handling

The application uses Middleware to validate incoming profile data and handle errors.

The following HTTP status codes are used:

| Status Code | Description |
|---|---|
| 200 | Request completed successfully |
| 201 | Profile created successfully |
| 400 | Invalid request data |
| 404 | Profile or route not found |
| 500 | Internal server error |

The application also includes centralized error-handling Middleware in `app.js`.

## 8. Postman Testing

All CRUD endpoints and validation cases were tested using Postman.

### Test 1 – Get All Profiles

```http
GET http://localhost:3000/api/profiles
```

Expected result: `200 OK`

### Test 2 – Get Profile by ID

```http
GET http://localhost:3000/api/profiles/1
```

Expected result: `200 OK`

### Test 3 – Create a Profile

```http
POST http://localhost:3000/api/profiles
```

Expected result: `201 Created`

### Test 4 – Update a Profile

```http
PUT http://localhost:3000/api/profiles/2
```

Expected result: `200 OK`

### Test 5 – Delete a Profile

```http
DELETE http://localhost:3000/api/profiles/2
```

Expected result: `200 OK`

### Test 6 – Validate Incorrect Data

A request with missing required fields or an invalid email address was tested.

Expected result: `400 Bad Request`

### Test 7 – Profile Not Found

```http
GET http://localhost:3000/api/profiles/999
```

Expected result: `404 Not Found`

## 9. Data Storage

Profile information is stored in a JavaScript array inside the Model.

This approach provides simple in-memory data management without requiring an external database.

## 10. Conclusion

During this assignment, I developed a backend application using Node.js and Express.js.

I practiced MVC architecture, modular routing, Controllers, Models, Middleware, CRUD operations, JSON request handling, and HTTP error responses.

I also tested the application's functionality using Postman.

This assignment helped me understand how a backend application is structured and how its components work together to process HTTP requests.

## 11. AI Tools Disclosure

AI tools were used for learning support, understanding programming concepts, and debugging assistance.

The code was reviewed, tested, and adapted as part of my own implementation.
