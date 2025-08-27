# ✍️ LeadMasters AI - Full-Stack Exam Platform

This project is a full-stack exam-taking application built as a fresher selection assessment for LeadMasters AI. It features a complete student-side interface for registration, taking a timed exam, and reviewing results. The application is built with modern, production-grade practices using the MERN stack with ES Modules and Tailwind CSS v4.

---

## ✨ Features

- **JWT Authentication**: Secure user registration and login with JSON Web Tokens.
- **Timed Exam Interface**: A clean interface to take a timed, 10-minute exam.
- **Randomized Questions**: Fetches a random set of questions from the backend for each attempt.
- **MCQ Format**: Classic multiple-choice question format with selectable options.
- **Auto-Submit**: The exam automatically submits when the timer runs out.
- **Score Calculation**: The backend calculates the score upon submission.
- **Detailed Results Page**: Shows the final score, percentage, and a question-by-question review of all right and wrong answers.

---

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), Tailwind CSS v4, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with Mongoose)
- **Authentication**: JSON Web Tokens (JWT), bcryptjs

---

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### **Prerequisites**

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- `npm` or `yarn`
- [MongoDB](https://www.mongodb.com/try/download/community) (or a MongoDB Atlas account)

### **Installation**

1.  **Clone the repository:**
    First, clone the project to your local machine.

    ```bash
    git clone https://github.com/sazcs/leadmasters-assignment
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd leadmaster-assignment
    ```

### **Backend Setup**

1.  **Navigate to the backend directory:**

    ```bash
    cd backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Create an environment file:**
    Create a `.env` file in the `backend` directory and add the following variables. Replace the placeholder values with your own.

    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_jwt_key
    ```

4.  **Seed the database:**
    This command will populate your database with sample questions.

    ```bash
    npm run data:import
    ```

5.  **Start the server:**
    ```bash
    npm run dev
    ```
    The backend server will be running on `http://localhost:5000`.

### **Frontend Setup**

1.  **Navigate to the frontend directory:**
    (From the root `leadmaster-assignment` directory)

    ```bash
    cd frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The frontend application will be available at `http://localhost:5173` (or another port if 5173 is busy).

---

## 🔌 API Endpoints

Here are the API endpoints available in the application.

| Method | Endpoint              | Description                         | Protected |
| :----- | :-------------------- | :---------------------------------- | :-------- |
| `POST` | `/api/auth/register`  | Register a new user                 | No        |
| `POST` | `/api/auth/login`     | Log in a user and get a token       | No        |
| `GET`  | `/api/exam/questions` | Fetch random questions for the exam | Yes       |
| `POST` | `/api/exam/submit`    | Submit answers and get score        | Yes       |

---

## 🧪 API Testing with Postman

To easily test the API, you can import the provided Postman collection.

1.  **Find the collection file** located at `backend/ExamAPI.postman_collection.json`.
2.  **Open Postman** and click the **Import** button.
3.  Select the `ExamAPI.postman_collection.json` file to import it.
4.  The collection includes requests for all endpoints and is pre-configured to automatically save your authentication token after you log in, making it simple to test the protected exam routes.

---
