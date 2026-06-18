# ALAB 318.3.1 - Expanding a RESTful API

**Version:** 1.0 | **Date:** 07/23/23

---

## Table of Contents

- [Introduction](#introduction)
- [Objectives](#objectives)
- [Submission](#submission)
- [Setup](#setup)
- [Part 1: Existing Routes](#part-1-existing-routes)
- [Part 2: Adding Additional Routes](#part-2-adding-additional-routes)
- [Part 3: Testing](#part-3-testing)
- [Part 4: Completion](#part-4-completion)

---

## Introduction

This assignment expands the example REST API explored during the lesson by adding additional routes and features common to APIs of its kind.

Reference the lesson materials, Express documentation, and other resources freely — but think critically about your own approach. The way something was done the first time is not always the best way.

> When working with legacy code on a team, never assume something is correct just because it was the previously accepted approach. Always look for ways to increase efficiency — both in the application and in the development process.

---

## Objectives

- Add additional features to an existing RESTful Express API
- Refactor existing code for efficiency, organization, and/or performance

---

## Submission

Submit your completed lab using the **Start Assignment** button on the assignment page in Canvas.

Your submission should include:
- A link to the GitHub repository for your project

---

## Setup

If you already have a working local copy of the lesson's example application, use that as your starting point. Otherwise:

```bash
# 1. Download and extract the final example CodeSandbox using the top-left menu
# 2. Rename the directory to an appropriate project name, then:

git init
npm install
nodemon index.js
```

Navigate to `http://localhost:3000` to confirm the application is running.

> **Git reminder:** Commit frequently throughout this assignment: every time something works.

---

## Part 1: Existing Routes

Before making any changes, take time to explore and fully understand the existing code. When working with someone else's codebase, understanding it before modifying it is essential.

The application starts with the following routes:

**Users**

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/` | Root / home |
| `GET` | `/api` | API info |
| `GET` | `/api/users` | Get all users |
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users/:id` | Get user by ID |
| `PATCH` | `/api/users/:id` | Update user by ID |
| `DELETE` | `/api/users/:id` | Delete user by ID |

**Posts**

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/posts` | Get all posts |
| `POST` | `/api/posts` | Create a post |
| `GET` | `/api/posts/:id` | Get post by ID |
| `PATCH` | `/api/posts/:id` | Update post by ID |
| `DELETE` | `/api/posts/:id` | Delete post by ID |

> These routes must remain functional throughout the assignment : assume active clients are depending on them.

---

## Part 2: Adding Additional Routes

Add the following routes using good organizational and coding practices. Not every route needs to be completed, these are for practice and will not be graded. Complete as many as possible to better prepare for future projects and assessments.

**User-Post Routes**

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/users/:id/posts` | Get all posts by the user with the specified `id` |
| `GET` | `/api/posts?userId=<VALUE>` | Get all posts by a user via query parameter |

> These two routes accomplish the same task in different ways — route parameter vs. query parameter. Both patterns are common in real APIs.

**Comments**

You do not have comments data yet, create a place to store it, but you do not need to populate it.

When creating a new comment via `POST /comments`, it should have the following shape:

```js
{
  id: "",       // unique identifier
  userId: "",   // id of the user who created the comment
  postId: "",   // id of the post the comment was made on
  body: ""      // text content of the comment
}
```

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/comments` | Get all comments |
| `POST` | `/comments` | Create a new comment |
| `GET` | `/comments/:id` | Get comment by ID |
| `PATCH` | `/comments/:id` | Update a comment's body by ID |
| `DELETE` | `/comments/:id` | Delete a comment by ID |
| `GET` | `/comments?userId=<VALUE>` | Get all comments by a specific user |
| `GET` | `/comments?postId=<VALUE>` | Get all comments on a specific post |
| `GET` | `/posts/:id/comments` | Get all comments on the post with the specified `id` |
| `GET` | `/users/:id/comments` | Get all comments made by the user with the specified `id` |
| `GET` | `/posts/:id/comments?userId=<VALUE>` | Get all comments on a post by a specific user |
| `GET` | `/users/:id/comments?postId=<VALUE>` | Get all comments by a user on a specific post |

**Scaling Note:**

As the data grows, so does the complexity of filtering across interconnected resources. A single middleware handler for all query parameter filtering could have simplified this, but adding it now would require significant refactoring. This illustrates why thinking about data structure and filtering strategy **before** building is so important.

If you have the time and are up for the challenge, explore implementing a universal query filter middleware.

---

## Part 3: Testing

Test every route you implement. Keep in mind:

- **Data resets on server restart** there is no persistent database; changes made at runtime are lost when nodemon restarts
- If a route doesn't work yet, **leave a comment** explaining potential next steps so you can revisit it later
- If any code **prevents the app from running**, comment it out before submission

---

## Part 4: Completion

Upload your project to a GitHub repository and submit it according to the submission instructions above.
