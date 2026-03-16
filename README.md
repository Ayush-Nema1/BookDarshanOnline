# DarshanEase - Temple Darshan Ticket Booking App
## Full-Stack MERN Application

---

## Project Structure

```
darshanease/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, Login, Profile
│   │   ├── templeController.js    # Temple CRUD
│   │   ├── slotController.js      # DarshanSlot CRUD
│   │   ├── bookingController.js   # Booking logic
│   │   └── donationController.js  # Donation logic
│   ├── middleware/
│   │   ├── auth.js                # JWT protect + role authorize
│   │   └── errorHandler.js        # Centralized error handling
│   ├── models/
│   │   ├── User.js
│   │   ├── Temple.js
│   │   ├── DarshanSlot.js
│   │   ├── Booking.js
│   │   └── Donation.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── temples.js
│   │   ├── slots.js
│   │   ├── bookings.js
│   │   └── donations.js
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Express app entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js     # Global auth state (React Context)
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Temples.js
    │   │   ├── TempleDetail.js    # Slot browsing + booking
    │   │   ├── MyBookings.js
    │   │   ├── Donations.js
    │   │   ├── Profile.js
    │   │   └── Admin.js
    │   ├── services/
    │   │   └── api.js             # All Axios API calls
    │   ├── App.js                 # Routes
    │   └── index.js
    └── package.json
```

---

## Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)
- npm

---

### 1. Clone / Download the project

```bash
cd darshanease
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/darshanease
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

Start backend:

```bash
npm run dev       # development (nodemon)
npm start         # production
```

Backend runs at: **http://localhost:5000**

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

The `"proxy": "http://localhost:5000"` in frontend `package.json` forwards all `/api` calls to the backend automatically.

---

## API Endpoints Reference

### Auth Routes (`/api/auth`)
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | /register | Public | Register new user |
| POST | /login | Public | Login and get JWT |
| GET | /me | Private | Get current user profile |
| PUT | /me | Private | Update profile |

### Temple Routes (`/api/temples`)
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | / | Public | List all temples (supports ?search=&state=) |
| GET | /:id | Public | Get single temple |
| POST | / | Admin | Create temple |
| PUT | /:id | Admin | Update temple |
| DELETE | /:id | Admin | Deactivate temple |

### Slot Routes (`/api/slots`)
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | / | Public | Get slots (?temple=id&date=YYYY-MM-DD) |
| POST | / | Admin/Organizer | Create slot |
| PUT | /:id | Admin/Organizer | Update slot |
| DELETE | /:id | Admin | Delete slot |

### Booking Routes (`/api/bookings`)
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | / | User | Create booking |
| GET | /my | User | Get own bookings |
| PUT | /:id/cancel | User | Cancel booking |
| GET | / | Admin | Get all bookings |

### Donation Routes (`/api/donations`)
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | / | User | Make donation |
| GET | /my | User | Get own donations |
| GET | / | Admin | Get all donations |

---

## User Roles

| Role | Permissions |
|------|-------------|
| USER | Register, Login, Browse temples/slots, Book darshan, Cancel booking, Donate |
| ORGANIZER | All USER permissions + Create/Update slots |
| ADMIN | All permissions + Manage temples, View all bookings and donations |

To make a user ADMIN, update their role directly in MongoDB:
```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "ADMIN" } })
```

---

## Testing with Postman

1. Register a user: `POST /api/auth/register`
2. Login: `POST /api/auth/login` → copy the `token`
3. Set `Authorization: Bearer <token>` header for protected routes
4. Create a temple (as ADMIN): `POST /api/temples`
5. Create a slot: `POST /api/slots`
6. Book: `POST /api/bookings`

---

## MongoDB Collections

- **users** – User accounts with hashed passwords and roles
- **temples** – Temple details (name, location, deity, timings)
- **darshanslots** – Available time slots linked to temples
- **bookings** – User bookings with seat deduction logic
- **donations** – Donation records linked to users and temples

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios, Bootstrap 5, React Toastify |
| Backend | Node.js, Express.js 4 |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Dev Tools | nodemon, morgan, dotenv |
