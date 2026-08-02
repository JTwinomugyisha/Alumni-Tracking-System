# Alumni Success Tracking System

A web-based information system for tracking graduate employment outcomes, built to help training programmes monitor placement, engagement, and career progression data in one place.

## Overview

Training and education programmes often struggle to track what happens to graduates after they leave — where they're placed, how their careers progress, and which parts of the programme are actually working. This system was built to solve that: a central platform for recording alumni profiles, employment outcomes, and engagement history, with reporting dashboards that turn that data into something a programme manager can actually act on.

## Features

- **Alumni & graduate profiles** — structured records of graduate information, programme history, and employment status
- **Role-based access control** — different user types (e.g. administrators, staff, alumni) see and edit only what's relevant to their role
- **Employment outcome tracking** — records placement status and career progression over time
- **Reporting dashboards** — visualises placement rates, engagement trends, and outcome data using Chart.js
- **Session management** — includes logout confirmation and session timeout handling to protect user data

## Tech Stack

- **Backend:** Node.js, Express
- **Templating:** Pug
- **Database:** MongoDB (Mongoose)
- **Frontend:** HTML, CSS, JavaScript
- **Visualisation:** Chart.js

## Getting Started

### Prerequisites

- Node.js (v16 or later recommended)
- MongoDB (local instance or a connection string, e.g. MongoDB Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/JTwinomugyisha/Alumni-Tracking-System.git
cd Alumni-Tracking-System

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# then fill in your MongoDB connection string and session secret in .env
```

### Environment Variables

Create a `.env` file in the project root with:

```
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
PORT=3000
```

### Running the app


npm start


The app will be available at `http://localhost:3000`.

## Project Structure

```
Alumni-Tracking-System/
├── models/         # Mongoose schemas (User, Alumni, etc.)
├── routes/         # Express route handlers
├── views/          # Pug templates
├── public/         # Static assets (CSS, client-side JS)
├── app.js          # Application entry point
└── package.json


## Role of the Author

Designed and built end-to-end as a solo project: requirements gathering, database schema design, role-based access control implementation, backend logic, and dashboard/reporting views.

## License

This project is available for educational and portfolio purposes.
