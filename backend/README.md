# KAHE Web Backend

Backend API for KAHE Web Application

## Project Structure

```
src/
├── server.js
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   └── property.controller.js
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   └── property.routes.js
├── middleware/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   └── logger.middleware.js
└── utils/
    └── (utility functions)
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/logout` - User logout (protected)
- `POST /api/auth/change-password` - Change password (protected)

### Users
- `GET /api/users` - Get all users (protected)
- `GET /api/users/:id` - Get user by ID (protected)
- `POST /api/users` - Create user (protected)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties` - Create property (protected)
- `PUT /api/properties/:id` - Update property (protected)
- `DELETE /api/properties/:id` - Delete property (protected)

## Health Check
- `GET /api/health` - Server health check
