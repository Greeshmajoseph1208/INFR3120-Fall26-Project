# Student Activity Tracker

## Project Information

- **Course:** INFR3120 – Web and Scripting Programming
- **Semester:** Fall 2026
- **Group:** 37
- **Project:** Part 2 – Final Release

## Project Description

The Student Activity Tracker is a web application designed to help students organize academic assignments, projects, examinations and other activities. Users can manage tasks, track deadlines and monitor their academic progress.

The final release incorporates an Angular frontend, user authentication, JWT-based authorization, Express REST APIs, MongoDB Atlas and cloud deployment through Render.

## Group Members and Contributions

| Greeshma Saji | Member 1 – Authentication and Security
    User model, backend registration, login, logout, session authentication, route protection, navbar styling and presentation slides.
| Thmisha Rasanathan | Member 2 – Angular Frontend and Design 
    Angular frontend development, login, registration and logout pages, JWT authentication, protected routes, activity management, UI styling, REST API integration, bug fixes, unit testing and GitHub integration.
| Houreen Raja | Member 3 – Backend and Integration
    REST API development, JWT backend authentication, MongoDB integration, error handling, CORS configuration, Render deployment and application integration.

## Project Links

- **GitHub Repository:** https://github.com/Greeshmajoseph1208/INFR3120-Fall26-Project
- **Live Application:** https://infr3120-fall26-project-student-activity.onrender.com/

## Application Features

- Angular user interface.
- User registration.
- User login and logout.
- JWT-based authentication.
- Authentication-dependent navigation.
- Protected activity management routes.
- View academic activities.
- Create new activities.
- Edit existing activities.
- Mark activities as completed.
- Delete activities.
- Form validation and error messages.
- Responsive website styling.
- Cloud database storage.

## Technologies Used

### Frontend

- Angular
- TypeScript
- HTML
- CSS
- Bootstrap
- Font Awesome
- RxJS

### Backend

- Node.js
- Express.js
- REST APIs
- JSON Web Tokens (JWT)
- Passport.js
- Mongoose
- CORS
- Express Session
- dotenv

### Database and Deployment

- MongoDB Atlas
- Render
- GitHub

### Development and Testing

- Visual Studio Code
- Angular CLI
- Git
- Vitest

## Project Structure

```text
INFR3120-Fall26-Project/
├── config/
│   ├── app.js
│   └── db.js
├── models/
│   ├── activity.js
│   └── user.js
├── routes/
│   ├── activity.js
│   ├── api.js
│   └── index.js
├── public/
├── views/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── activity-list/
│   │   │   │   ├── add-activity/
│   │   │   │   ├── edit-activity/
│   │   │   │   ├── footer/
│   │   │   │   ├── header/
│   │   │   │   ├── home/
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   └── logout/
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── models/
│   │   │   │   └── activity.ts
│   │   │   ├── services/
│   │   │   │   ├── activity.ts
│   │   │   │   ├── activity.spec.ts
│   │   │   │   └── auth.ts
│   │   │   ├── api.config.ts
│   │   │   ├── app.config.ts
│   │   │   ├── app.routes.ts
│   │   │   ├── app.ts
│   │   │   └── app.html
│   │   ├── index.html
│   │   └── styles.css
│   ├── angular.json
│   └── package.json
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Angular Routing

| Route | Description | Access |
|---|---|---|
| / | Home page | Public |
| /home | Home page | Public |
| /login | User login | Public |
| /register | User registration | Public |
| /logout | Logout confirmation | Public |
| /activities | Activity list | Public |
| /activities/add | Add activity form | Authenticated |
| /activities/edit/:id | Edit activity form | Authenticated |

## Authentication and Security

The application uses JWT authentication to connect the Angular frontend with the Express backend.

- Users register and log in through Angular forms.
- The backend validates user credentials and generates a JWT.
- The JWT expires after two hours.
- Angular stores the authentication token in sessionStorage.
- Protected API requests include a Bearer authorization token.
- The Angular authentication guard restricts access to protected routes.
- The navigation bar displays Login or Logout based on authentication status.
- Logout removes the locally stored token and user information.
- Backend middleware verifies JWT tokens before allowing protected operations.
- Sensitive environment variables are stored in a local .env file excluded from GitHub.

## Activity Data Model

| Field | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique activity identifier |
| name | String | Activity name |
| course | String | Associated course |
| dueDate | Date | Activity deadline |
| comment | String | Additional information |
| status | String | Current activity status |

Available activity statuses:

- Pending
- In Progress
- Completed

## REST API Endpoints

### Authentication

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Authenticate user and generate JWT |

### Activity Management

| HTTP Method | Endpoint | Authentication |
|---|---|---|
| GET | /api/activities | Not required |
| GET | /api/activities/:id | Not required |
| POST | /api/activities | Required |
| PUT | /api/activities/:id | Required |
| PATCH | /api/activities/:id/complete | Required |
| DELETE | /api/activities/:id | Required |

The API returns JSON responses containing a success indicator, activity data and applicable messages.

## Installation and Setup

### Clone the Repository

```bash
git clone https://github.com/Greeshmajoseph1208/INFR3120-Fall26-Project.git
cd INFR3120-Fall26-Project
```

### Backend Setup

Install dependencies:

```bash
npm install
```

Create a .env file in the main project directory with the following environment variables:

```dotenv
PORT=4000
SESSION_SECRET=your_session_secret
JWT_SECRET=your_jwt_secret
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholders with valid configuration values.

Start the Express backend:

```bash
npm start
```

Backend URL: http://localhost:4000

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
ng serve --port 4200
```

Frontend URL: http://localhost:4200

Both servers must remain running during local development.

## Testing and Validation

Angular unit tests were implemented to verify frontend components and activity service functionality.

Run the tests from the frontend directory:

```bash
ng test --watch=false
```

### Unit Test Results

| Test Suite | Tests Passed |
|---|---:|
| App | 2/2 |
| Header | 1/1 |
| Footer | 1/1 |
| Home | 2/2 |
| Activity List | 1/1 |
| Add Activity | 2/2 |
| Edit Activity | 1/1 |
| Activity Service | 2/2 |
| **Total** | **12/12** |

### Production Build

```bash
ng build
```

| Validation | Result |
|---|---|
| Test files | 8/8 passed |
| Unit tests | 12/12 passed |
| Failed tests | 0 |
| Unhandled test errors | 0 reported |
| Production build | Successful |
| MongoDB Atlas connection | Successful |
| REST API activity retrieval | HTTP 200 OK |

The production build completed with a non-blocking bundle size warning.

Full end-to-end authentication and CRUD functionality should be verified following the final deployment.

## Bug Fixes and Improvements

The following improvements were implemented during integration:

- Added missing Angular login, registration and logout components.
- Implemented JWT authentication and protected Angular routes.
- Replaced hardcoded authentication status with dynamic user authentication.
- Updated activity services to support REST API response formats.
- Added Bearer token authorization to protected API requests.
- Corrected the Complete Activity endpoint to update activity status instead of deleting the activity.
- Added the missing Delete Activity API endpoint.
- Resolved frontend and backend merge conflicts.
- Updated Angular unit tests to match the REST API response format.
- Removed unused Angular imports.
- Verified MongoDB Atlas connectivity.

## GitHub Branch Management

| Branch | Purpose |
|---|---|
| main | Final integrated application |
| authentication | Backend authentication development |
| angular-frontend | Angular frontend development |
| rest-api | Backend REST API development |
| integration | Frontend and backend integration |
| angular-authentication | Angular authentication, API corrections and final frontend testing |

Individual branches and pull requests were used to manage group contributions, resolve conflicts and integrate application functionality.

## Cloud Deployment

The application uses Render for cloud hosting and MongoDB Atlas for database storage.

### Angular Frontend Configuration

| Setting | Value |
|---|---|
| Hosting Platform | Render |
| Service Type | Static Site |
| Root Directory | frontend |
| Build Command | npm ci && npm run build |
| Publish Directory | dist/frontend/browser |
| Rewrite Source | /* |
| Rewrite Destination | /index.html |

The backend requires the MongoDB connection string, session secret and JWT secret to be configured through Render environment variables.

The integrated main branch should be used for the final deployment.

## Code References and Acknowledgements

- INFR3120 Web and Scripting Programming lecture materials.
- Group 37 Student Activity Tracker – Project Part 1.
- Angular Documentation: https://angular.dev/
- RxJS Documentation: https://rxjs.dev/
- Bootstrap Documentation: https://getbootstrap.com/
- Font Awesome: https://fontawesome.com/
- Express Documentation: https://expressjs.com/
- Passport.js Documentation: https://www.passportjs.org/
- JWT Documentation: https://jwt.io/
- MongoDB Documentation: https://www.mongodb.com/docs/
- Mongoose Documentation: https://mongoosejs.com/
- Render Documentation: https://render.com/docs/
- OpenAI ChatGPT – Assistance with Angular component and authentication code, JWT integration, REST API corrections, unit testing, debugging and Git merge conflict resolution.

## Copyright

Copyright © 2026 Group 37. All Rights Reserved.