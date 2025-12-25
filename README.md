# Permit Request Service Portal 🚀

## Table of Contents
- [Description](#description-)  

- [Features](#features-)  
   - [User Functionality](#user-functionality-%E2%80%8D)  
   - [Admin Functionality](#admin-functionality-%EF%B8%8F)  
   - [Navigation & Access Control](#navigation-logic-)  
   - [Page Metadata](#page-metadata-%EF%B8%8F)  
- . [Purpose](#purpose-)  
- . [Setup & Installation](#setup--installation-%EF%B8%8F)  


## Description 📝


This project is a ***simplified Permit Request Service Portal*** that allows users to submit, track, and manage permit applications, while enabling administrators to review and process those applications.

## Features ✨

### User Functionality 🧑‍💻

- Users can submit permit applications without signing in.

- Users can submit multiple permit applications, regardless of whether they are logged in or not

- Users can sign up and create an account to:
  - View the status of their applications.

- Logged-in users can edit the description of their applications only while the application is **under review**.

- Once an application is approved or rejected by an admin, it becomes **read-only** and can no longer be modified.

- When a user logs in:

   - Their name is shown in the navigation bar.

  -  If the user has applications, an additional link appears in the navbar that directs them to `/user` to view their applications.

   - If the user has no applications, no additional link appears.


### Admin Functionality 🛠️

- Admin users can review submitted applications.

- Admins can approve or reject applications, updating their status accordingly.

- Admins have access to **all submitted applications** for review.

- The application status ("Pending", "Approved", "Rejected") is clearly and visually distinguished on all pages by **changing** its color depending on the **admin's**  review —**yellow for Pending (default), green for Approved, and red for Rejected**—so that every status is easily identifiable.


### Navigation Logic 🚦

- When a user logs in:

  - If the user is an admin and there are applications, they are redirected to `/review`.

  - If the user is not an admin and has applications linked to their email, they are redirected to `/user` to view application statuses.

  - If the user has no applications, they are redirected to `/apply` to submit a new application.

  - If the user is an admin with no applications, they are redirected to the home page.

- **Access control:**
  - Non-admin users cannot access `/review`.  
  - If a non-admin tries to visit `/review`, they are redirected to the home page.  

### Page Metadata 🏷️
- Every page in the portal includes meta tags and a title for SEO and clarity.

## Purpose 🎯

The goal of this project is to showcase a simple, functional permit management workflow with:  

- Role-based access control 🔐
- Application lifecycle management 📄  
- Conditional routing based on user role and application status 🔄
- Dynamic navigation based on user state 🧭


## Setup & Installation ⚙️

This project consists of three main parts:
- **Client:** Nuxt

- **Server:** NestJS

- **Database:** MongoDB

### Prerequisites 📦
- **Node.js** (v18+ recommended)

- **Package manager:** npm, pnpm, or bun

- **MongoDB** (local or MongoDB Atlas)

### Server Setup (NestJS) 🖥️

1. Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3. Create a `.env` file in the `server` directory:
    ```bash
    # Local MongoDB
    MONGO_URL=mongodb://localhost:27017/your-database-name

    # OR MongoDB Atlas
    # MONGO_URL=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/your-database-name
    JWT_SECRET=your_jwt_secret_key
    CLIENT_URL=http://localhost:3000
    PORT=5000
    ```

    ⚠️ **Note:** Ensure MongoDB is running (local or Atlas) before starting the server.

4. Start the server:
    ```bash
    npm run start:dev
    ```

### Admin User (for Testing) 👑


- An admin user is needed to test reviewing and managing applications. You can create one by signing up normally and then setting `is_admin` to `true` in MongoDB.


### Client Setup (Nuxt) 🌐

1. Navigate to the client directory:
    ```bash
    cd client
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Create a `.env` file in the client directory:
    ```bash
    NUXT_PUBLIC_API_URL=http://localhost:5000
    ```
4. Start the Nuxt development server:
    ```bash
    npm run dev
    ```
