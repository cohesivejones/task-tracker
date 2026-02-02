# Task Tracker

A full-stack task tracking and prioritization web application built with React, TypeScript, and Node.js.

## Features

- ✅ Create, edit, and delete tasks
- 📋 Mark tasks as complete/incomplete
- 🎯 Drag-and-drop prioritization
- 📱 Mobile-first responsive design
- 🔒 Type-safe with TypeScript on both frontend and backend
- ✨ Runtime validation with Zod
- 💾 Persistent storage with SQLite
- 🎨 Clean, modern UI

## Tech Stack

### Frontend
- **React** with TypeScript
- **Vite** for fast development
- **@dnd-kit** for drag-and-drop functionality
- **Zod** for type-safe validation
- Plain CSS for styling

### Backend
- **Node.js** with TypeScript
- **Express** for REST API
- **Drizzle ORM** for database management
- **SQLite** for data persistence
- **Better-SQLite3** for database driver
- **Zod** for request validation

### Shared
- Shared TypeScript types and Zod schemas between frontend and backend

## Project Structure

```
task-tracker/
├── client/          # React frontend
├── server/          # Express backend
└── shared/          # Shared types and schemas
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation & Running

#### Terminal 1 - Backend Server

```bash
cd task-tracker/server
npm install
npm run dev
```

The backend server will start on `http://localhost:3001`

#### Terminal 2 - Frontend Development Server

```bash
cd task-tracker/client
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Usage

1. Open your browser to `http://localhost:5173`
2. Click "Add New Task" to create a task
3. Drag tasks up and down to reorder them
4. Click the checkbox to mark tasks as complete
5. Click the X button to delete tasks

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `PUT /api/tasks/reorder/batch` - Reorder tasks
- `DELETE /api/tasks/:id` - Delete a task
- `GET /health` - Health check

## Database

The application uses SQLite with Drizzle ORM for migrations. The database file (`tasks.db`) is created automatically when you first run the server.

### Database Commands

```bash
cd task-tracker/server

# Generate migration
npm run db:generate

# View database in Drizzle Studio
npm run db:studio
```

## Building for Production

### Backend

```bash
cd task-tracker/server
npm run build
npm start
```

### Frontend

```bash
cd task-tracker/client
npm run build
# The build output will be in the dist/ directory
```

## Mobile Support

The application is fully responsive and optimized for mobile devices with:
- Touch-friendly drag-and-drop
- Larger tap targets on mobile
- Responsive layout that adapts to screen size

## Development Notes

- All request payloads are validated using Zod schemas
- Types are shared between frontend and backend for consistency
- The drag-and-drop implementation uses @dnd-kit with touch support
- Database migrations are managed by Drizzle Kit

## License

ISC
