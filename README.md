# Workout Tracker Frontend

A mobile-first React application for tracking workout sessions, exercises, and sets.

## Features

- User authentication (Login/Register) with JWT
- Session management (Create, Read, Update, Delete)
- Exercise tracking per session
- Workout set tracking (reps and weight)
- Mobile-optimized UI with Tailwind CSS
- Redux state management with persistence
- Protected routes

## Tech Stack

- React 18 with TypeScript
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- Vite for build tooling

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

3. Update the API base URL in `.env`:

```
VITE_API_BASE_URL=http://your-backend-url/api
```

4. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Project Structure

- `/src/api` - API service layer
- `/src/components` - Reusable React components
- `/src/pages` - Page components
- `/src/store` - Redux store and slices
- `/src/types` - TypeScript type definitions
- `/src/utils` - Utility components and functions

## API Endpoints Expected

### Auth

- POST `/api/auth/login` - Login user
- POST `/api/auth/register` - Register new user

### Sessions

- GET `/api/sessions` - Get all sessions
- GET `/api/sessions/:id` - Get session by ID
- POST `/api/sessions` - Create new session
- PUT `/api/sessions/:id` - Update session
- DELETE `/api/sessions/:id` - Delete session

### Exercises

- GET `/api/sessions/:sessionId/exercises/:exerciseId` - Get exercise
- POST `/api/sessions/:sessionId/exercises` - Create exercise
- PUT `/api/sessions/:sessionId/exercises/:exerciseId` - Update exercise
- DELETE `/api/sessions/:sessionId/exercises/:exerciseId` - Delete exercise

### Workout Sets

- POST `/api/sessions/:sessionId/exercises/:exerciseId/sets` - Add set
- PUT `/api/sessions/:sessionId/exercises/:exerciseId/sets/:setId` - Update set
- DELETE `/api/sessions/:sessionId/exercises/:exerciseId/sets/:setId` - Delete set
