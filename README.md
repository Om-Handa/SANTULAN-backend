# 🧠 Santulan Backend

<div align="center">

<img src="https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js" />
<img src="https://img.shields.io/badge/Express.js-API-black?style=for-the-badge&logo=express" />
<img src="https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb" />
<img src="https://img.shields.io/badge/JWT-Authentication-red?style=for-the-badge" />

### REST API for Santulan Mental Wellness Platform

</div>

---

## ✨ Features

### 🔐 Authentication System

* User Registration
* User Login
* JWT Token Authentication
* Protected APIs

### 🧠 Assessment Engine

* PHQ-9 Depression Assessment
* GAD-7 Anxiety Assessment
* Severity Calculation
* Assessment History Tracking
* 14-Day Reassessment Cycle

### 📋 Task Management

* Personalized Daily Tasks
* Severity-Based Recommendations
* Task Assignment System
* Task Completion Tracking

### 📊 Dashboard APIs

* User Statistics
* Assessment Progress
* Completion Rate Analysis

---

## 🏗 Architecture

```text
Client
   ↓
Express API
   ↓
Controllers
   ↓
Services
   ↓
MongoDB Atlas
```

---

## 📁 Project Structure

```bash
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│
├── middleware/
│
├── models/
│
├── routes/
│
├── utils/
│
├── data/
│
├── seeders/
│
├── .env
│
├── server.js
│
└── package.json
```

---

## 🗄 Database Models

### User

```text
name
email
password
mentalState
lastAssessmentDate
nextAssessmentDate
```

### Assessment

```text
user
phq9Answers
gad7Answers
depressionScore
anxietyScore
depressionSeverity
anxietySeverity
```

### Task

```text
title
description
category
severityTarget
```

### UserTask

```text
user
task
completed
assignedDate
completedAt
```

---

## 🚀 Installation

```bash
git clone <backend-repository-url>

cd backend

npm install

npm run dev
```

---

## 🌐 Environment Variables

Create `.env`

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET_KEY
```

---

## 🔗 API Endpoints

### Authentication

```http
POST /api/auth/register

POST /api/auth/login
```

### User

```http
GET /api/users/profile
```

### Assessment

```http
POST /api/assessments/submit

GET /api/assessments/history
```

### Tasks

```http
GET /api/tasks

POST /api/tasks/assign-daily

GET /api/tasks/my-tasks

PATCH /api/tasks/complete/:id
```

---

## 🔒 Security

* Password Hashing (bcrypt)
* JWT Authentication
* Protected Routes
* Input Validation

---

## 📈 Future Enhancements

* Community System
* Resource Management
* AI Recommendations
* Email Notifications
* Admin Dashboard
* Analytics

---

## 👨‍💻 Developed By

**Om Handa**

Full Stack Developer

---
