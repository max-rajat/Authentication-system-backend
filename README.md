# 🔐 Authentication & Authorization System (Backend)

A secure backend system built using Node.js and Express.js that implements user authentication and role-based authorization using JWT.

---

## 🚀 Features

* User Signup & Login
* Password hashing using bcrypt
* JWT-based authentication
* Role-based authorization (Admin / User)
* Protected routes using middleware
* Secure token handling with cookies

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* JWT (JSON Web Token)
* bcrypt

---

## 📌 API Endpoints

### 🔓 Public Routes

* **POST /signup** → Register a new user
* **POST /login** → Login user and generate token

### 🔐 Protected Routes

* **GET /profile** → Accessible only to logged-in users
* **GET /admin** → Accessible only to admin users

---

## 🔒 Security Features

* Passwords are hashed before storing in database
* JWT tokens are used for authentication
* Middleware verifies token before granting access
* Role-based access control implemented

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## 📂 Project Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/authentication-system-backend.git
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Run the server

```
npm start
```

Server will run on:
👉 http://localhost:3000

---

## 🧪 Testing

You can test all APIs using:

* Postman
* Thunder Client (VS Code Extension)

---

## 📁 Folder Structure (Example)

```
├── controllers
├── middlewares
├── models
├── routes
├── config
├── .env
├── server.js
```

---

## 💡 Future Improvements

* Add refresh token system
* Implement email verification
* Add rate limiting for security
* Build frontend (React) integration

---

## 👨‍💻 Author

**Rajat Kumar**

* GitHub: https://github.com/max-rajat

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!
