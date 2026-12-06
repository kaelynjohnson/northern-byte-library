# Northern Byte Library

A basic library web application built for the culminating project (Part B, First Release). Admins can add, edit, and delete books, and signed-in users can view the catalog.

## Team Northern Byte

- Kaelyn Johnson - Project Manager and Front-End Developer
- John Doe (placeholder) - Back-End Developer
- Jane Doe (placeholder) - Database Programmer
- Jack Doe (placeholder) - Security Programmer and Web Designer

**Note:** This project is being completed individually by Kaelyn Johnson with the instructor's approval. John Doe, Jane Doe, and Jack Doe are placeholder team members, so all commits in this repository are from Kaelyn Johnson.

## Tech Stack

- Front end: React (Vite) and React Router
- Back end: Node.js and Express (MVC structure: models, controllers, routes)
- Database: MongoDB with Mongoose
- Authentication: JWT sign in and sign out, with admin and user roles

## Features

- Sign up, sign in, and sign out
- Admin: add, edit, and delete books
- User: view books
- REST API for users, authentication, and books

## How to Run

1. Install MongoDB and start it locally.
2. In the project root, run `npm install`.
3. In the `client` folder, run `npm install`, then `npm run dev`.
4. Open http://localhost:5173 in a browser.

The backend runs on http://localhost:3000 and connects to a local database named `Library`.