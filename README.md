# 🛕 DarshanEase — Temple Darshan Ticket Booking App

A full-stack **MERN** web application for booking darshan tickets at temples across India.

**Live Repo:** https://github.com/Ayush-Nema1/BookDarshanOnline

---

## 👥 Team Setup — Kaise Chalayein

### Prerequisites (Pehle Install Karo)
- [Node.js v16+](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com/)

---

### Step 1 — Project Clone Karo
```bash
git clone https://github.com/Ayush-Nema1/BookDarshanOnline.git
cd BookDarshanOnline
```

### Step 2 — Backend Setup
```bash
cd backend
npm install
```

`.env` file banao `backend/` folder mein:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/darshanease
JWT_SECRET=darshanease_secret_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

Database seed karo (temples + slots + admin account):
```bash
node seed.js
```

Backend start karo:
```bash
npm run dev
```
✅ Backend runs at: **http://localhost:5000**

---

### Step 3 — Frontend Setup
New terminal mein:
```bash
cd frontend
npm install
npm start
```
✅ Frontend runs at: **http://localhost:3000**

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@darshanease.com | admin123 |
| User | Register karke banao | - |

---

## 📁 Project Structure

```
BookDarshanOnline/
├── backend/
│   ├── config/         → MongoDB connection
│   ├── controllers/    → Auth, Temple, Slot, Booking, Donation logic
│   ├── middleware/     → JWT auth + error handler
│   ├── models/         → User, Temple, DarshanSlot, Booking, Donation
│   ├── routes/         → All API routes
│   ├── seed.js         → Sample data script
│   └── server.js       → Express app entry point
│
└── frontend/
    └── src/
        ├── components/ → Navbar, PrivateRoute
        ├── context/    → AuthContext (global state)
        ├── pages/      → Home, Login, Register, Temples, Booking, Admin
        └── services/   → Axios API calls
```

---

## 🌐 API Endpoints

| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login |
| GET | /api/temples | Public | All temples |
| GET | /api/slots?temple=id&date=YYYY-MM-DD | Public | Available slots |
| POST | /api/bookings | User | Book darshan |
| GET | /api/bookings/my | User | My bookings |
| PUT | /api/bookings/:id/cancel | User | Cancel booking |
| POST | /api/donations | User | Make donation |
| GET | /api/bookings | Admin | All bookings |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js 18, React Router v6, Bootstrap 5, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Dev Tools | nodemon, morgan, dotenv |

---

## ✨ Features

- 🔐 JWT Authentication with Role-Based Access (USER / ADMIN / ORGANIZER)
- 🛕 Browse temples across India
- 📅 View available darshan slots by date
- 🎟️ Book darshan tickets with seat management
- ❌ Cancel bookings
- 🪔 Make donations to temples
- ⚙️ Admin panel — manage temples, slots, bookings, donations

---

## 👨‍💻 Developer

**Ayush Nema** — [GitHub](https://github.com/Ayush-Nema1)
