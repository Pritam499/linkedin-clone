# LinkedIn-like Community Platform

A mini LinkedIn-like community platform built with React (frontend), Node.js/Express (backend), and PostgreSQL (database). This application includes user authentication, post creation, and profile viewing features.

## Features

- **User Authentication**
  - Register with name, email, password, and bio
  - Login with email and password
  - JWT-based authentication

- **Posts**
  - Create text posts
  - View all posts in a public feed
  - See author name and timestamp for each post

- **Profiles**
  - View user profiles
  - See all posts by a specific user

## Tech Stack

**Frontend:**
- React
- React Router
- Material-UI
- Axios

**Backend:**
- Node.js
- Express
- PostgreSQL
- Bcrypt (password hashing)
- JSON Web Tokens (authentication)

## Installation

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example` and update with your credentials:
   ```bash
   cp .env.example .env
   ```

4. Set up PostgreSQL database:
   - Create a database named `linkedin_clone`
   - Run the SQL schema from `database/schema.sql`

5. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd ../client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React application:
   ```bash
   npm start
   ```
   The application will open in your browser at `http://localhost:3000`

## Usage

1. Register a new account or login with existing credentials
2. Create posts from the home page
3. View your profile or other users' profiles
4. See all posts in the public feed

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login an existing user
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (authenticated)
- `GET /api/profile/:id` - Get user profile and posts

## Project Structure

```
linkedin-clone/
├── client/               # React frontend
│   ├── public/           # Static files
│   └── src/              # React components
│       ├── components/   # Reusable components
│       ├── context/      # Auth context
│       ├── pages/        # Page components
│       └── App.js        # Main app component
├── server/               # Node.js backend
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── db.js             # Database connection
│   └── index.js          # Server entry point
└── database/             # Database schema
    └── schema.sql        # PostgreSQL schema
```

## Demo Credentials

You can use these test credentials:

**Admin User:**
- Email: admin@example.com
- Password: password123

**Regular User:**
- Email: user@example.com
- Password: password123

## Future Enhancements

- Add comments functionality
- Implement likes on posts
- Add user connections/following system
- Include image uploads for posts
- Implement real-time updates with WebSockets

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).