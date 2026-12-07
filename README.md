# Student Management API

A RESTful API built with Node.js and Express for managing university student records, featuring secure authentication and role-based access control.

The system allows regular users to view and search student information, while administrators have full control over student records, including creating, updating, and deleting them.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** JavaScript
- **Authentication:** JSON Web Token (JWT)
- **Password Security:** bcrypt
- **Environment Configuration:** dotenv
- **API Testing:** Postman

## Concepts Practiced

- RESTful API design and HTTP methods
- Routing and request-response handling
- Middleware implementation
- JWT authentication and role-based authorization
- Password hashing and verification
- Input validation and centralized error handling
- Modular architecture and separation of concerns
- In-memory data management

## Getting Started

Clone the repository:

    git clone <repository-url>

Navigate to the project directory:

    cd student-management-api

Install dependencies:

    npm install

Create a `.env` file in the root directory:

    PORT=5000
    JWT_SECRET=your_secret_key
    JWT_EXPIRES_IN=1h

Start the development server:

    npm run dev


## Note

This project currently uses in-memory storage, so data resets when the server restarts.

---

**Nexus Backend Project** | Built with Node.js & Express.