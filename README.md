# HoopHub

HoopHub is a basketball-focused social platform where users can share posts about open runs, highlights, gear, training progress, and basketball-related conversations.

## Introduction

This project was built as a full-stack web application using Express, client-side JavaScript, RESTful API routes, and SQLite database persistence.

The app allows users to view posts, create new posts, and click a user to simulate logging in. HoopHub is designed for basketball players and fans who want a simple place to share updates and connect through basketball-related content.

## Features

- Express server
- Static front-end pages
- RESTful API routes
- Client-side `fetch()` requests
- View all posts
- Create a new post
- Click a user to simulate logging in
- Display welcome message for selected user
- Automatically fill the post author field after selecting a user
- SQLite database for post persistence
- Controller, service, model, route, and database structure

## Installation

Clone or download the project, then install the required dependencies.

```bash
npm install
```

## Dependencies

This project uses:

- Express
- Body-parser
- SQLite3

## Database Setup

Before running the app for the first time, set up the SQLite database by running:

```bash
node server/db/setupDatabase.js
```

This creates the HoopHub database and inserts starter posts.

The database file is created inside:

```text
server/db/hoophub.db
```

## Commands to Run

Start the server with:

```bash
npm start
```

The server runs at:

```text
http://localhost:1337
```

## Pages

Home page:

```text
http://localhost:1337/
```

Login page:

```text
http://localhost:1337/login
```

Signup page:

```text
http://localhost:1337/signup
```

## API Routes

### Post Routes

Get all posts:

```text
GET /api/post
```

Get one post:

```text
GET /api/post/:index
```

Create a post:

```text
POST /api/post
```

Update a post:

```text
PUT /api/post/:index
```

Patch a post:

```text
PATCH /api/post/:index
```

Delete a post:

```text
DELETE /api/post/:index
```

### User Routes

Get all users:

```text
GET /api/user
```

Get one user:

```text
GET /api/user/:index
```

Create a user:

```text
POST /api/user
```

Update a user:

```text
PUT /api/user/:index
```

Patch a user:

```text
PATCH /api/user/:index
```

Delete a user:

```text
DELETE /api/user/:index
```

## User Documentation

To use HoopHub:

1. Open the home page at `http://localhost:1337/`.
2. Choose one of the user buttons under the Choose a User section.
3. The page displays a welcome message for the selected user.
4. The selected user's name is placed into the author field.
5. Fill out the post title and post body.
6. Click the Post button.
7. The new post appears in the trending posts feed.
8. Posts are saved in the SQLite database and remain after the server restarts.

## Development Notes

The app uses Express for the server and RESTful routing. The front end communicates with the server using asynchronous `fetch()` calls. Posts are stored in a SQLite database through the service layer.

The controller handles request and response logic, while the service layer handles database operations. This keeps the project organized and separates responsibilities between routes, controllers, services, models, database files, and client-side files.

The user feature currently uses an in-memory array from the user controller. The post feature uses SQLite database persistence.

## Project Structure

```text
server/
  app.js
  route/
    postRoutes.js
    userRoutes.js
  controller/
    postController.js
    userController.js
  service/
    postService.js
    userService.js
  model/
    post.js
    user.js
  db/
    Create-db.sql
    database.js
    setupDatabase.js
    hoophub.db

client/
  views/
    index.html
    login.html
    signup.html
  public/
    css/
      style.css
    js/
      main.js
```

## What Works

- The homepage loads through Express.
- Login and signup pages load through Express.
- Static CSS and JavaScript files load correctly.
- Posts are loaded from the server using `fetch()`.
- Users are loaded from the server using `fetch()`.
- Users can click a name to simulate logging in.
- A welcome message appears after a user is selected.
- The selected user fills the author field.
- New posts can be created from the homepage.
- Posts are saved in a SQLite database.
- Posts remain after the server restarts.
- The post API uses route, controller, service, and database layers.

## Future Improvements

- Add real password authentication
- Store users in the database
- Connect each post directly to a logged-in user
- Add post categories such as runs, gear, training, and highlights
- Add comments and likes
- Add edit and delete buttons on the front end
- Improve login and signup form functionality
- Add better validation and error messages
- Improve mobile responsiveness

## Summary

HoopHub demonstrates a full-stack application with server-side routing, client-side fetch requests, RESTful API design, and database persistence. The project brings together previous lab concepts and expands them into a finished web application.