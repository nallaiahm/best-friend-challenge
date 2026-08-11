# Best Friend Challenge ❤️

Best Friend Challenge is a two-player quiz application where users can create a personal quiz, share a room code with their friend, and check how well they know each other.

The application allows users to create custom questions, invite another player using a room code, answer timed questions, and view the final score and match percentage after both players complete the quiz.

## Features

* Create a custom quiz with multiple questions
* Generate a unique room code for each quiz
* Join a quiz using a room code
* Two-player quiz experience
* 30 seconds timer for each question
* Answers are locked after submission
* Prevent changing submitted answers
* Wait for both players before showing results
* Calculate score and match percentage
* Display winner
* Responsive design for desktop and mobile

## Technologies Used

### Frontend

* React.js (Vite)
* React Router DOM
* Axios
* CSS

### Backend

* Node.js
* Express.js
* CORS

### Storage

* In-memory storage

The storage logic is separated so it can be replaced with a database like MySQL in the future.

---

# Project Structure

```
Best-Friend-Challenge

├── backend
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── utils
│   ├── data
│   ├── server.js
│   └── package.json
│
└── frontend
    ├── src
    │   ├── components
    │   ├── pages
    │   ├── services
    │   ├── styles
    │   ├── App.jsx
    │   └── main.jsx
    │
    └── package.json
```

---

# How to Run the Project

## Requirements

Make sure you have:

* Node.js installed
* npm installed

---

## Run Backend

Open terminal inside the backend folder:

```bash
cd backend
npm install
npm run dev
```

The backend will start on:

```
http://localhost:5000
```

---

## Run Frontend

Open another terminal inside the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on:

```
http://localhost:5173
```

Open the frontend URL in the browser.

---

# Application Flow

1. User creates a quiz by entering questions and options.

2. The application generates a unique room code.

3. The creator shares the room code with their friend.

4. The second user joins using the room code.

5. Both players answer the questions.

6. Each question has a countdown timer.

7. After both players finish, the application calculates:

   * Individual scores
   * Matching percentage
   * Winner

8. The final result is displayed.

---

# API Endpoints

## Create Quiz

```
POST /api/createQuiz
```

Creates a new quiz room.

---

## Join Quiz

```
POST /api/joinQuiz
```

Allows another player to join using the room code.

---

## Get Quiz

```
GET /api/quiz/:roomCode
```

Fetches quiz details and questions.

---

## Submit Answer

```
POST /api/submitAnswer
```

Stores player answers and locks the submitted answer.

---

## Get Result

```
GET /api/result/:roomCode
```

Returns the final result after both players complete the quiz.

---

# Future Improvements

Some improvements that can be added:

* User authentication
* Database integration using MySQL/MongoDB
* WebSocket based real-time updates
* Multiple players in one room
* Chat feature
* Better animations

---

# Note

This project currently uses in-memory storage, so active quiz rooms will be cleared when the backend server restarts.

The project was developed as part of a technical assignment to demonstrate frontend development, backend API creation, and full-stack application development.
