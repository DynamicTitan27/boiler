# Lab Exam Boilerplate

A complete, single-page full-stack web development boilerplate using Node.js, Express, MongoDB (Mongoose), and Vanilla HTML/CSS/JS. Designed for a university lab exam, this project features a clean architecture with strict separation between the frontend and backend.

## Features

- **Frontend**: Single-page application using Vanilla HTML, CSS, and JavaScript. Styled with Bootstrap 5.
- **Backend**: RESTful API built with Node.js and Express.
- **Database**: Local MongoDB database connection using Mongoose.
- **Client-Side Validation**: Strict input validation for Record IDs and Names.
- **Dynamic DOM Manipulation**: Real-time updates to the UI using the Fetch API (POST, GET, DELETE).

## Project Structure

```
boilor/
├── models/
│   └── Record.js         # Mongoose schema for the Record model
├── public/
│   ├── index.html        # Main HTML file (UI)
│   ├── script.js         # Frontend JavaScript (Validation, Fetch API, DOM manipulation)
│   └── style.css         # Custom styling
├── package.json          # Project metadata and dependencies
├── server.js             # Node.js Express server
└── README.md             # This file
```

## Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)

## Getting Started

1. **Start MongoDB**: 
   Ensure your local MongoDB instance is running on the default port `27017`.
   You can usually start it via terminal based on your OS (e.g., `brew services start mongodb-community` on macOS).

2. **Install Dependencies**:
   Open a terminal in the project root directory and run:
   ```bash
   npm install
   ```

3. **Start the Server**:
   Run the following command to start the Express server:
   ```bash
   npm start
   ```
   The server will start running on `http://localhost:3000`.

4. **View the Application**:
   Open your web browser and navigate to `http://localhost:3000`.

## Accessing the Database via Terminal

You can interact with your MongoDB database directly from the terminal using the MongoDB Shell (`mongosh` or `mongo`).

1. **Open the MongoDB Shell**:
   Open a new terminal window and type:
   ```bash
   mongosh
   ```
   *(Note: Use `mongo` if you are on an older version of MongoDB)*

2. **Connecting to the Database**:
   Switch to the database used in the boilerplate (`LabExamDB`):
   ```js
   use LabExamDB
   ```

3. **Viewing the Collections**:
   To see the collections (tables) in your database:
   ```js
   show collections
   ```
   *You should see a `records` collection once you've added data.*

4. **Querying Data**:
   To view all saved records from the terminal, run:
   ```js
   db.records.find()
   // or for formatted output:
   db.records.find().pretty()
   ```

5. **Exiting the Shell**:
   To exit the MongoDB Shell, type:
   ```js
   exit
   ```

## API Endpoints

- `POST /api/records`: Create a new record.
- `GET /api/records`: Fetch all records.
- `DELETE /api/records/:id`: Delete a record by its MongoDB ID.
