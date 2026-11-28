# Chitkara Wallah: Scalable EdTech LMS Platform 🎓

A modern, production-grade EdTech platform tailored for university students and competitive exam aspirants (JEE, NEET, GATE, Foundation). Built with the **MERN Stack + TypeScript**, cloud-hosted on **MongoDB Atlas**, featuring high-performance video streaming, interactive quizzes, multi-role RBAC, and seamless online enrollment.

---

## 👥 Project Team Details

* **Institution:** Chitkara University Institute of Engineering and Technology (CUIET), Punjab
* **Course:** Back End Engineering-II Project (BEE-II)
* **Team Members:**
  * **Dishant Soni** (2410990222) — *Full-Stack Architecture, MongoDB Cloud & Backend APIs*
  * **Nishi Dhiman** (2410991293) — *Payment Gateway Flow & Course Enrollment Module*
  * **Mehak** (2410991264) — *Video Streaming Engine, Player Controls & Progress Tracking*
  * **Niyati** (2410991298) — *Frontend UI/UX, PW Design System & Interactive Classroom*

---

## 🚀 Key Features

* **Cloud Persistence:** Live connection to **MongoDB Atlas Cloud Database** (`chitkara_wallah`) with automatic seeding and zero data loss.
* **Role-Based Access Control (RBAC):** Industry-standard **JWT (JSON Web Tokens)** authentication with distinct permissions for `Admin`, `Instructor`, and `Student`.
* **Adaptive Video Streaming:** Custom HTML5 video engine supporting signed lecture streams with playback controls, theater mode, and progress checkpoints.
* **1-Click Checkout & Batches:** Authentic PhysicsWallah-inspired enrollment modal supporting UPI/Card checkout and immediate post-payment access in **"My Batches"**.
* **Interactive Classroom:** Section-by-section syllabus browser, embedded timed quizzes with instant grading, notes viewer, and doubt resolution drawer.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Axios |
| **Backend** | Node.js, Express.js, TypeScript, RESTful Architecture |
| **Database** | MongoDB Atlas (Cloud Replica Set), Mongoose ODM |
| **Security** | JWT (RS256/HS256), bcrypt password hashing, CORS, Helmet, Input validation |
| **Tools** | Git, GitHub, Docker, Postman, PowerPoint COM Automation |

---

## ⚡ Quick Start Guide

### Prerequisites
* Node.js (v18+)
* npm (v9+)
* Active Internet connection (for MongoDB Atlas connection)

### 1. Clone the repository
```bash
git clone https://github.com/D1i2s3/Chitkara-Wallah-LMS.git
cd Chitkara-Wallah-LMS
```

### 2. Install Dependencies
```bash
# Install root, backend, and frontend packages
npm install
npm install --prefix server
npm install --prefix client
```

### 3. Configure Environment Variables
Copy `.env.example` to `server/.env` and ensure your database connection string is set:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_super_secret_jwt_key
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.jxcqsjo.mongodb.net/chitkara_wallah?retryWrites=true&w=majority
```

### 4. Run Development Servers
```bash
npm run dev
```
* **Frontend:** `http://localhost:5173`
* **Backend API:** `http://localhost:5000`

### 5. Run Automated Test Suite 🧪
Execute the full end-to-end API, security, and authorization test suite:
```bash
npm test
```
* **Coverage:** Health Check, JWT Auth & bcrypt encryption, Course Catalog & Faculty Populate, 1-Click Enrollment & Duplicate Prevention, EnrollmentGuard Video Stream Protection, RBAC, and Admin Revenue Aggregation.
* **Pass Rate:** 100% (17/17 tests passing in <2 seconds).

---

## 📄 Documentation & Presentation
* 📊 [Project Presentation (PDF)](./Chitkara_Wallah_Final_Presentation.pdf)
* 📑 [Project Presentation (PPTX)](./Chitkara_Wallah_Final_Presentation.pptx)
