# Task A & B - API Pagination & React Optimization

Two separate coding tasks demonstrating backend API design and frontend React optimizations.

## Task A - API Pagination & Validation (Node/Express/Mongoose)

Express API with cursor-based pagination, input validation, and MongoDB integration.

### Features
- Cursor pagination: `GET /api/tasks?limit=10&cursor=<last_id>&status=done`
- Input validation (limit max 50, status enum validation)
- MongoDB index on `{ createdAt: -1, status: 1 }`
- Centralized error handling
- Response format: `{ items: [...], nextCursor: "66f..." }`

### Setup & Run
```bash
# Navigate to task-a
cd task-a

# Install dependencies
npm install

# Seed database with 150 sample tasks
npm run seed

# Start server
npm start
```

### API Endpoints
- `GET /api/tasks` - Get tasks (default limit: 10)
- `GET /api/tasks?limit=5` - Limit results
- `GET /api/tasks?status=done` - Filter by status
- `GET /api/tasks?cursor=<id>&limit=10` - Paginate with cursor

### Requirements
- MongoDB running locally on `mongodb://localhost:27017`
- Node.js

---

## Task B - React Performance Optimization

React app with debounced search, optimized re-renders, and proper state management.

### Features
- Debounced search input (300ms delay)
- Performance optimizations with `useMemo`, `useCallback`, `memo`
- Loading, error, and empty states
- Retry functionality on errors
- Component splitting to prevent unnecessary re-renders

### Setup & Run
```bash
# Navigate to task-b
cd task-b

# Install dependencies
npm install

# Start development server
npm start
```

### Optimizations Demonstrated
- Custom `useDebounce` hook
- Memoized components with `React.memo`
- Memoized callbacks with `useCallback`
- Memoized values with `useMemo`
- Proper component separation

---

## Project Structure
```
├── task-a/                 # Backend API
│   ├── models/Task.js      # MongoDB Task model
│   ├── server.js           # Express server with pagination
│   ├── seed.js             # Database seeding script
│   └── package.json
├── task-b/                 # Frontend React app
│   ├── src/
│   │   ├── components/TaskList.js  # Optimized task list
│   │   ├── hooks/useDebounce.js    # Debounce hook
│   │   ├── App.js                  # Main app component
│   │   └── index.js
│   └── package.json
└── README.md
```

## TestingP
- **Task A**: Use browser or curl to test API endpoints
- **Task B**: Type in search box to see debouncing and optimizations in action