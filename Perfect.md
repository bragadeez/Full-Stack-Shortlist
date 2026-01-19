Perfect 👍
This is exactly how a **senior dev** would approach a **3-hour assignment**: **setup first, code later, phases clear**.

I’ll do **two things** in this reply:

1️⃣ **Divide the entire assignment into clear, time-boxed phases**
2️⃣ **Give you exact commands + setup steps for Phase 2 (Tech Stack Setup)**

You already finished **Phase 1 (Directory setup)** → good.

---

# 🧭 Overall Plan (3-Hour Execution Strategy)

| Phase       | Name                | Goal                             | Time          |
| ----------- | ------------------- | -------------------------------- | ------------- |
| **Phase 1** | Project Structure   | Monorepo folders                 | ✅ Done       |
| **Phase 2** | Tech Stack Setup    | Backend + Frontend ready to code | **30–40 min** |
| **Phase 3** | Backend Core        | DB, Auth, Models                 | 45 min        |
| **Phase 4** | Feature Logic       | Duplicate rule + APIs            | 30 min        |
| **Phase 5** | Frontend Core       | Auth + Routing                   | 30 min        |
| **Phase 6** | Integration         | Connect FE ↔ BE                  | 20 min        |
| **Phase 7** | Validation & README | Test flows + docs                | 15 min        |

This keeps you **safe under 3 hours**.

---

# ✅ Phase 1 – Project Structure (DONE)

You said:

> i have setup up the directory

So we assume this exists:

```
feature-request-system/
├── backend/
└── frontend/
```

✅ Phase 1 complete.

---

# ⚙️ Phase 2 – Tech Stack Setup (DO THIS NOW)

We’ll **only install what is mandatory**.
No fancy tooling. No overengineering.

---

## 🔹 Phase 2A – Backend Setup (Node + Express + Mongo)

📍 Go inside backend:

```bash
cd backend
npm init -y
```

### Install required dependencies

```bash
npm install express mongoose dotenv bcryptjs jsonwebtoken cors
```

### Install dev dependency

```bash
npm install nodemon --save-dev
```

---

### Backend `package.json` (update scripts)

```json
{
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

---

### Create `.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/feature_requests
JWT_SECRET=supersecretkey
```

⚠️ **Mandatory as per assignment**
Sensitive data → `.env` ✔

---

### Create `server.js`

```js
import app from "./src/app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

### Create `src/app.js`

```js
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

export default app;
```

---

### Create DB connection (`src/config/db.js`)

```js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;
```

---

### Test Backend Setup

```bash
npm run dev
```

You should see:

```
MongoDB Connected
Server running on port 5000
```

✅ Backend stack is ready.

---

## 🔹 Phase 2B – Frontend Setup (React)

📍 Go inside frontend:

```bash
cd ../frontend
npm create vite@latest .
```

Choose:

```
Framework: React
Variant: JavaScript
```

---

### Install dependencies

```bash
npm install
npm install axios react-router-dom
```

---

### Start frontend

```bash
npm run dev
```

You should see React running at:

```
http://localhost:5173
```

---

### Clean React Boilerplate (important)

Edit `src/main.jsx`:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

Edit `src/App.jsx`:

```jsx
export default function App() {
  return <h1>Feature Request System</h1>;
}
```

✅ Frontend ready.

---

## 🎯 Phase 2 Outcome (VERY IMPORTANT)

At the end of Phase 2, you must have:

✔ Backend server running
✔ MongoDB connected
✔ React app running
✔ `.env` in place
✔ No red errors

If this works → **you’re 30% done already**.

---

# 🧩 Phase 3 – What Comes Next (Preview)

Next phase we will:

### Phase 3 – Backend Core

- User schema
- FeatureRequest schema
- JWT auth middleware
- Role middleware

### Phase 4 – Business Logic

- Duplicate title check
- `/my-requests`
- `/all-requests`

### Phase 5 – Frontend Core

- Auth context
- Login/Register
- Protected routes

---

## ✅ Your Next Action

👉 **Confirm Phase 2 is done**
(or paste any error)

Then I’ll **start Phase 3 (Backend Core Models + Auth)** immediately, step by step, no jumps.

We’ll move like a real production sprint 🚀
