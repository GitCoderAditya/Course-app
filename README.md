# Course App

A simple RESTful API for a course platform, built with Node.js, Express, and MongoDB. The app supports user and admin authentication, course creation and purchase, and role-based access control.

## Features

- **User Authentication:** Signup and signin with hashed passwords using bcrypt and JWT-based authentication.
- **Admin Authentication:** Separate admin signup/signin with JWT authentication.
- **Course Management:** Admins can create, update, and list their courses.
- **Course Purchase:** Authenticated users can purchase courses.
- **Role-based Middleware:** Protects routes for users and admins.
- **MongoDB Integration:** Uses Mongoose for schema modeling and database operations.

## Project Structure

```
.
├── db.js
├── index.js
├── package.json
├── README.md
├── middlewares/
│   ├── admin.js
│   └── user.js
└── routes/
    ├── adminRouter.js
    ├── course.js
    └── user.js
```

## API Endpoints

### User Routes (`/api/v1/user`)
- `POST /signup` — Register a new user.
- `POST /signin` — Login and receive a JWT token.
- `GET /purchases` — View purchased courses (requires authentication).

### Admin Routes (`/api/v1/adminRouter`)
- `POST /signup` — Register a new admin.
- `POST /signin` — Login as admin and receive a JWT token.
- `POST /createCourse` — Create a new course (admin only).
- `PUT /Course` — Update a course (admin only).
- `GET /Course/bulk` — List all courses created by the admin.

### Course Routes (`/api/v1/course`)
- `POST /purchase` — Purchase a course (user only).
- `GET /preview` — Preview available courses.

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB Atlas connection string (already set in code)

### Installation

1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd course-app
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the server:
   ```sh
   npm run dev
   ```
   The server will run on `http://localhost:3000`.

## Environment Variables

- The MongoDB connection string is hardcoded in [`index.js`](index.js). For production, consider using environment variables.

## Technologies Used

- [Express](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/)
- [bcrypt](https://www.npmjs.com/package/bcrypt)
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken)
- [Node.js](https://nodejs.org/)

## Notes

- All protected routes require a `token` header with a valid JWT.
- Admin and user tokens are signed with different secret keys.

## License

This project is licensed under the ISC License.

---

*Happy Learning!*