# 🚀 Real-Time Productivity Management System (Mini SaaS)

A Full-Stack MERN application built for a dynamic, real-time task and productivity management experience. This system includes smart task prioritization, real-time WebSocket updates, and dynamic productivity insights.

## 🔗 Live Links
- **Frontend Live URL:** https://agumentik-assessment2026.vercel.app/
- **Backend Live URL:** https://agumentik-assessment2026.onrender.com

---

## 🛠️ Tech Stack
- **Frontend:** React.js, Redux Toolkit, Tailwind CSS, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Real-Time Engine:** Socket.io (WebSockets)
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs

---

## ✨ Core Features & Modules

### 🔐 Module 1: Authentication & Task System
- Secure User Registration and Login using JWT.
- Fully protected dashboard routes.
- Full CRUD operations for tasks (Create, Read, Update, Delete).
- Data persists in a MongoDB cloud database.

### ⚡ Module 2: Smart Task Prioritization Engine
- Tasks are dynamically assigned priority scores based on their proximity to deadlines.
- **Overdue tasks** automatically receive the highest priority and are visually highlighted in red.
- **High-priority tasks** (deadlines approaching fast) are highlighted in orange.
- Real-time sorting: Highest priority first, then by earliest created.

### 📊 Module 4: Productivity Insights Dashboard
- Dynamically tracks and displays user-specific metrics.
- Shows Total Tasks, Pending Tasks, and Tasks Completed Today.
- Automatically calculates and displays the user's **"Most Active Category"**.

---

## 🔌 Real-Time Implementation (Socket.io Deep Dive)

To meet the requirement of updating the UI within **1 second without a page refresh**, **Socket.io** was integrated to handle bidirectional, real-time communication between the client and server.

### Backend Implementation:
1. **Socket Initialization:** The `Server` from Socket.io is attached to the HTTP server alongside Express.
2. **Room-Based Architecture:** For data privacy, a user should only see updates to their own tasks. When a user connects, they emit a `joinRoom` event with their `userId`. The backend then places their socket connection into a specific room (`socket.join(userId)`).
3. **Event Emitting:** The `io` instance is injected into the Express app (`app.set('io', io)`). Inside the `taskRoutes`, whenever a POST, PUT, or DELETE request is successfully executed, the server emits a `task_updated` event **only** to the specific user's room:
   ```javascript
   req.app.get('io').to(req.user.id).emit('task_updated');
