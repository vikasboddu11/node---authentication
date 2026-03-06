# Node.js Session Authentication (MVC)

A simple **Stateful Authentication System** built using **Node.js, Express, MongoDB, and EJS** following the **MVC architecture**.

This project allows users to:

* Register a new account
* Login with username and password
* Store sessions in MongoDB
* Access protected routes
* Logout securely

---

# Features

* User Registration
* Password Hashing with bcrypt
* Login Authentication
* Express Sessions
* MongoDB Session Storage
* Protected Routes using Middleware
* Logout Functionality
* MVC Architecture

---

# Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* Express Session
* connect-mongodb-session
* bcrypt
* EJS
* TailwindCSS

---

# Project Structure

```
node-auth/
│
├── config/
│   └── user.js
│
├── controllers/
│   └── userController.js
│
├── middlewares/
│   └── authMiddleWare.js
│
├── models/
│   └── userModel.js
│
├── routers/
│   └── userRouter.js
│
├── views/
│   ├── login.ejs
│   ├── register.ejs
│   └── welcome.ejs
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

---

# Installation

Clone the repository:

```
git clone https://github.com/vikasboddu11/node-auth.git
```

Go into the project folder:

```
cd node-auth
```

Install dependencies:

```
npm install
```

---

# Environment Variables

Create a `.env` file in the root folder.

```
MONGO_URI=your_mongodb_connection_string
SECRET_SESSION=your_secret_key
```

---

# Run the Project

Start the server:

```
node app.js
```

Server will run at:

```
http://localhost:3000
```

---

# Authentication Flow

1. User registers with username, email, and password.
2. Password is hashed using bcrypt before saving to MongoDB.
3. User logs in using username and password.
4. Server validates credentials.
5. Session is created and stored in MongoDB.
6. Protected routes are accessed only if session exists.
7. User can logout which destroys the session.

---

# Authentication Type

This project uses **Stateful Authentication**.

Why?

* Session data is stored in **MongoDB**
* Server keeps track of logged-in users
* Authentication state is stored on the server

---

# Author

Vikas
