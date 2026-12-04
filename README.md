# IMR Movie Portal

## Project Overview

IMR Movie Portal is a full-stack web application developed for the CPRG 306 Web Development II course at SAIT. The application allows authenticated users to browse and search movies, while administrators can add, edit, and delete movie records.

## Team Members

- Juan Garcia — Backend development, database, authentication, integration, and deployment.
- Gaurab Sapkota — Frontend development, user interface, and navigation.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- PostgreSQL
- Git and GitHub
- Vercel

## Features

- Responsive user interface
- User login and logout
- Role-based access control
- Movie library connected to Supabase
- Search by movie title, actor, or release year
- Add, edit, and delete movie records
- Input validation and error handling
- Persistent database storage

## User Permissions

| Feature | Administrator | Regular User |
|---|---|---|
| View movies | Yes | Yes |
| Search movies | Yes | Yes |
| Add movies | Yes | No |
| Edit movies | Yes | No |
| Delete movies | Yes | No |

Database permissions are enforced using Supabase Row Level Security (RLS).

## Local Installation

1. Clone the GitHub repository.
2. Run `npm install`.
3. Create a `.env.local` file using `.env.example` as a reference.
4. Configure the Supabase URL and publishable key.
5. Run `npm run dev`.
6. Open http://localhost:3000 in your browser.

## Deployment

The application is deployed using Vercel.

Live website: https://imr-movie-portal-five.vercel.app

GitHub repository: https://github.com/juancg15/imr-movie-portal

## Course Information

- Institution: Southern Alberta Institute of Technology (SAIT)
- Course: CPRG 306 — Web Development II
- Assignment: Full-Stack Web Applications
- Semester: Fall 2026