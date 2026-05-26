# Zuntra

A professional Pinterest-inspired full stack web application built with React, Node.js, Express, and MongoDB.

## Features

- Responsive masonry discovery feed
- Passwordless login and register flows with JWT authentication
- Infinite scrolling post feed
- Post detail view with likes, saves, and comments
- Upload posts with local image storage
- User profiles with saved and created posts
- Search and category filtering
- REST API with MongoDB models and protected routes

## Setup

```bash
npm run install:all
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/zuntra
JWT_SECRET=change-this-secret
CLIENT_URL=http://localhost:5173
```

Run both apps:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
