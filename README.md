# 🚀 MERN CRUD App with Authentication

## 📌 Project Overview

This is a full-stack MERN application with user authentication using JWT.
Users can register, login, and manage their own items securely.

---

## ✨ Features

* 🔐 User Registration & Login
* 🔑 JWT Authentication (Token-based security)
* ➕ Add Items
* 📥 View Items
* ❌ Delete Items
* 🔒 Protected Routes (only logged-in users can access)

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js + Express.js
* **Database:** MySQL
* **Authentication:** JWT (JSON Web Token)

---

## 📸 Screenshots

### 🔐 Login Page

![Login](screenshots/login.png)

### 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

### ➕ Add Item

![Add Item](screenshots/add-item.png)

### ❌ Delete Item

![Delete](screenshots/delete-item.png)

---

## ⚙️ How to Run the Project

### 🔹 Backend Setup

```bash
cd backend
npm install
npm run dev
```

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🗄️ Database Setup

* Create MySQL database: `mern_auth_db`
* Run `database.sql` file
* Update `.env` file with your DB credentials

---

## 🔐 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Items

* GET `/api/items`
* POST `/api/items`
* DELETE `/api/items/:id`

---

## 👩‍💻 Author

**Bhoomi Gowda**

---

## 🎯 Conclusion

This project demonstrates a complete full-stack CRUD application with authentication, secure APIs, and database integration using the MERN stack.

---
