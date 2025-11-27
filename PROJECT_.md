# Task Management Application - Comprehensive Project Prompt

## Project Overview

A full-stack task management web application built with the MERN stack (MongoDB, Express.js, React, Node.js) that allows users to organize their work through topics and subtopics with a hierarchical structure.

## Core Functionality

### User Authentication & Authorization

- **User Registration**: New users can create accounts with secure password hashing
- **User Login**: Authenticated login system with JWT token generation
- **Protected Routes**: Dashboard and profile pages accessible only to authenticated users
- **Session Management**: Token-based authentication stored in localStorage
- **User Profile**: View and manage user account information

### Task Organization Structure

The application uses a two-tier hierarchical structure:

1. **Topics (Main Categories)**

   - Primary organizational units for grouping related tasks
   - Each topic has a title and description
   - Users can create multiple topics
   - Topics belong to specific users (user-specific data)

2. **Subtopics (Tasks/Sub-items)**
   - Individual tasks or sub-items under a parent topic
   - Each subtopic has:
     - Title and description
     - Completion status (completed/incomplete)
     - Association with a parent topic
   - Users can mark subtopics as complete/incomplete
   - Subtopics can be edited and deleted

### Key Features

- **CRUD Operations**: Full Create, Read, Update, Delete functionality for both topics and subtopics
- **Status Tracking**: Visual indication of task completion status
- **Responsive Design**: Mobile-friendly interface that works across devices
- **Real-time Updates**: Immediate UI updates when tasks are modified
- **User-specific Data**: Each user sees only their own topics and subtopics

## Technical Architecture

### Backend (Node.js + Express)

**Technology Stack:**

- Express 5.1.0 - Web application framework
- MongoDB with Mongoose 8.19.2 - Database and ODM
- bcrypt/bcryptjs - Password hashing
- CORS - Cross-origin resource sharing
- JWT - Token-based authentication

**Server Configuration:**

- Port: 5000
- Database: MongoDB running on localhost:27017
- Database Name: task-management

**API Structure:**

- `/api/auth` - Authentication endpoints (login, signup)
- `/api/topics` - Topic management endpoints
- `/api/subtopics` - Subtopic management endpoints
- `/api/users` - User profile management endpoints

**Folder Structure:**

```
backend/
├── controllers/     # Business logic for routes
├── middleware/      # Authentication & validation middleware
├── models/          # Mongoose schemas (User, Topic, Subtopic)
├── routes/          # API route definitions
├── test/           # Test files
├── server.js       # Main application entry point
└── .env            # Environment variables
```

### Frontend (React + Vite)

**Technology Stack:**

- React 19.1.1 - UI library
- React Router DOM 7.9.5 - Client-side routing
- Axios 1.13.1 - HTTP client for API requests
- Vite (Rolldown) - Build tool and dev server
- JWT decode - Token handling

**Key Components:**

- `Login.jsx` - User authentication form
- `Signup.jsx` - User registration form
- `Dashboard.jsx` - Main task management interface
- `Profile.jsx` - User profile page

**Folder Structure:**

```
frontend/
├── src/
│   ├── api/         # API service layer
│   ├── components/  # React components
│   ├── context/     # React context for state management
│   ├── assets/      # Static assets (images, icons)
│   ├── App.jsx      # Main app component with routing
│   ├── main.jsx     # Application entry point
│   └── index.css    # Global styles
└── package.json
```

**Routing Structure:**

- `/login` - Login page (public)
- `/signup` - Registration page (public)
- `/` - Dashboard (protected)
- `/profile` - User profile (protected)

## Data Models

### User Schema

```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Topic Schema

```javascript
{
  title: String (required),
  description: String,
  userId: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Subtopic Schema

```javascript
{
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  topicId: ObjectId (ref: Topic, required),
  userId: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /register` - Create new user account
- `POST /login` - Authenticate user and return JWT token

### Topic Routes (`/api/topics`)

- `GET /` - Get all topics for authenticated user
- `GET /:id` - Get specific topic by ID
- `POST /` - Create new topic
- `PUT /:id` - Update existing topic
- `DELETE /:id` - Delete topic and associated subtopics

### Subtopic Routes (`/api/subtopics`)

- `GET /topic/:topicId` - Get all subtopics for a specific topic
- `GET /:id` - Get specific subtopic by ID
- `POST /` - Create new subtopic
- `PUT /:id` - Update subtopic (including completion status)
- `DELETE /:id` - Delete subtopic

### User Routes (`/api/users`)

- `GET /profile` - Get authenticated user's profile
- `PUT /profile` - Update user profile information

## Security Features

1. **Password Security**:

   - Passwords hashed using bcrypt before storage
   - Never stored or transmitted in plain text

2. **Authentication**:

   - JWT tokens for stateless authentication
   - Tokens include user ID and expiration time
   - Protected routes verify token validity

3. **Authorization**:

   - Middleware validates user ownership of resources
   - Users can only access their own topics and subtopics

4. **CORS Configuration**:
   - Configured to accept requests from frontend origin
   - Prevents unauthorized cross-origin requests

## User Interface Features

### Dashboard

- **Topic List**: Display all user's topics with descriptions
- **Topic Creation**: Form to add new topics
- **Subtopic Management**:
  - Expand/collapse topics to view subtopics
  - Add new subtopics to any topic
  - Toggle completion status with checkboxes
  - Edit subtopic details inline
  - Delete subtopics with confirmation

### Visual Design Elements

- Clean, modern interface with card-based layouts
- Color-coded status indicators (completed vs. incomplete)
- Responsive grid/flexbox layouts
- Hover effects and smooth transitions
- Loading states for async operations
- Error handling with user-friendly messages

### User Experience

- Intuitive navigation between pages
- Persistent login state across sessions
- Quick access to profile from any page
- Logout functionality with session cleanup
- Form validation with helpful error messages
- Confirmation dialogs for destructive actions

## Development Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone or navigate to the project directory**

2. **Backend Setup**:

```bash
cd backend
npm install
# Configure .env file with database URL and JWT secret
npm start
```

3. **Frontend Setup**:

```bash
cd frontend
npm install
npm run dev
```

4. **MongoDB Setup**:

- Ensure MongoDB is running on localhost:27017
- Database will be automatically created on first connection

### Environment Variables

Create a `.env` file in the backend directory:

```
MONGO_URI=mongodb://localhost:27017/task-management
JWT_SECRET=your_secret_key_here
PORT=5000
```

## Future Enhancement Ideas

### Feature Additions

1. **Due Dates & Reminders**: Add deadline tracking for subtopics
2. **Priority Levels**: Assign priority (high, medium, low) to tasks
3. **Tags & Categories**: Multiple categorization options
4. **Search & Filter**: Find tasks by keywords or status
5. **Drag & Drop**: Reorder topics and subtopics
6. **Collaboration**: Share topics with other users
7. **Progress Tracking**: Visual progress bars for topic completion
8. **Notes & Comments**: Add detailed notes to tasks
9. **File Attachments**: Attach documents to subtopics
10. **Dark Mode**: Toggle between light and dark themes

### Technical Improvements

1. **Email Verification**: Confirm email addresses during signup
2. **Password Reset**: Forgot password functionality
3. **Data Export**: Export tasks to CSV/JSON
4. **Push Notifications**: Browser notifications for deadlines
5. **Offline Support**: Progressive Web App with offline capability
6. **Real-time Sync**: WebSocket integration for multi-device sync
7. **Performance**: Implement pagination for large datasets
8. **Testing**: Add unit and integration tests
9. **Docker**: Containerize application for easy deployment
10. **Cloud Database**: Migrate to MongoDB Atlas for production

## Best Practices Implemented

1. **Code Organization**: Modular structure with separation of concerns
2. **Error Handling**: Try-catch blocks and error middleware
3. **Input Validation**: Server-side validation for all user inputs
4. **RESTful API**: Follows REST principles for API design
5. **Component Reusability**: DRY principle in React components
6. **State Management**: Efficient state handling with React hooks
7. **Responsive Design**: Mobile-first approach to styling
8. **Security**: JWT authentication and protected routes
9. **Database Indexing**: Optimized queries with proper indexes
10. **Version Control**: Git for tracking changes and collaboration

## Use Cases

1. **Personal Task Management**: Individual users organizing daily tasks
2. **Project Planning**: Breaking down projects into manageable topics
3. **Study Organization**: Students organizing subjects and assignments
4. **Work Projects**: Professional task tracking by department or client
5. **Goal Tracking**: Personal goals broken into actionable steps
6. **Event Planning**: Organizing events with multiple categories
7. **Content Creation**: Managing content pipelines and workflows
8. **Team Coordination**: Individual workload management
9. **Habit Tracking**: Building habits with recurring tasks
10. **Research Projects**: Organizing research topics and findings

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:

   - Ensure MongoDB is running: `mongod` or `sudo systemctl start mongod`
   - Check connection string in server.js

2. **CORS Errors**:

   - Verify CORS middleware is configured
   - Check frontend API base URL matches backend port

3. **Authentication Failures**:

   - Clear localStorage and re-login
   - Verify JWT secret is consistent
   - Check token expiration time

4. **Port Already in Use**:
   - Change port in server.js or kill process using port
   - `lsof -ti:5000 | xargs kill` (Mac/Linux)

## Contributing Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License & Credits

This is an educational project demonstrating full-stack web development with the MERN stack. Feel free to use, modify, and distribute as needed for learning purposes.

---

**Last Updated**: November 2025
**Version**: 1.0.0
**Maintainer**: [Your Name]
