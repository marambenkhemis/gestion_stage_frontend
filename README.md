# GestionStage – Frontend

## Project Overview

GestionStage is a web application designed to manage internship applications.

The frontend is developed using Angular 21 and TypeScript. It provides the structure for user interaction and internship application management.

## Technologies Used

- Angular 21
- TypeScript 5.9
- HTML5
- CSS3
- RxJS

## Main Modules

### Internship Applications
- Add internship applications.
- Display internship applications.
- Manage application information.

### User Interface
- Angular standalone components.
- Application routing.
- Reusable services.
- TypeScript models for application data.

## Project Structure

```text
src/
└── app/
    ├── components/
    │   └── candidature/
    │       ├── candidature-add/
    │       └── candidature-list/
    │
    ├── models/
    │   ├── candidature.ts
    │   ├── role.ts
    │   ├── statut.ts
    │   └── user.ts
    │
    ├── services/
    │   └── candidature-service.ts
    │
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts
```

## Installation and Execution

### Prerequisites
- Node.js
- npm
- Angular CLI

### 1. Clone the repository

```bash
git clone https://github.com/marambenkhemis/gestion_stage_frontend
```

### 2. Navigate to the project

```bash
cd gestion_stage_frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

### 5. Open the application

Navigate to:

http://localhost:4200

## Backend Connection

The frontend is intended to communicate with the Spring Boot backend through REST APIs.

Backend default address:

http://localhost:8082

## Project

GestionStage – Internship Application Management System
