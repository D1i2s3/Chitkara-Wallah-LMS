# PROJECT REPORT
## On
# CHITKARA WALLAH: A SCALABLE MERN STACK EDTECH LMS PLATFORM WITH JWT AUTHENTICATION AND ROLE-BASED ACCESS CONTROL

**Submitted in partial fulfilment of the requirement for the Course BEE-II (24CSE0315) of**  
**BACHELOR OF COMPUTER SCIENCE AND ENGINEERING**  
**B.E. Batch-2024**  
**in**  
**July-Dec 2026**

---

### Under the Guidance of
**Dr. Muskan Chawla**  
*Course Coordinator, BEE-II*  

**Mr. Ashutosh Kumar**  
*Project Guide*  

### Submitted By
* **Dishant Soni** (Roll No.: 2410990222) — *Team Leader & Full-Stack Architect*  
* **Nishi Dhiman** (Roll No.: 2410991293)  
* **Mehak** (Roll No.: 2410991264)  
* **Niyati** (Roll No.: 2410991298)  

**DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING**  
**CHITKARA UNIVERSITY, PUNJAB**  

---

## CERTIFICATE

This is to certify that the project entitled **“Chitkara Wallah: A Scalable MERN Stack EdTech LMS Platform with JWT Authentication and Role-Based Access Control”** has been submitted for the Bachelor of Engineering in Computer Science and Engineering at Chitkara University, Punjab during the academic semester July 2026 – December 2026 is a bonafide piece of project work carried out by:
* **Dishant Soni** (Roll No.: 2410990222)
* **Nishi Dhiman** (Roll No.: 2410991293)
* **Mehak** (Roll No.: 2410991264)
* **Niyati** (Roll No.: 2410991298)

towards the partial fulfillment for the award of the course **BEE-II (24CSE0315)** under the guidance and supervision of **Mr. Ashutosh Kumar**.

<br/>

**Sign. of Project Guide:** Mr. Ashutosh Kumar  
**Course Coordinator:** Dr. Muskan Chawla  

---

## CANDIDATE’S DECLARATION

We, **DISHANT SONI, NISHI DHIMAN, MEHAK, and NIYATI** (Roll Nos.- 2410990222, 2410991293, 2410991264, 2410991298), B.E. Batch-2024 of Chitkara University, Punjab hereby declare that the BEE-II Project Report entitled **“CHITKARA WALLAH: A SCALABLE MERN STACK EDTECH LMS PLATFORM WITH JWT AUTHENTICATION AND ROLE-BASED ACCESS CONTROL”** is an authentic and original piece of work carried out by us. Any data or literature provided in this study is authentic to the best of our knowledge. This report has not been submitted previously to any other university or institute for the award of any degree or diploma.

| Sign. of Student 1 | Sign. of Student 2 | Sign. of Student 3 | Sign. of Student 4 |
| :---: | :---: | :---: | :---: |
| **Dishant Soni** | **Nishi Dhiman** | **Mehak** | **Niyati** |
| Roll No.: 2410990222 | Roll No.: 2410991293 | Roll No.: 2410991264 | Roll No.: 2410991298 |

**Place:** Chitkara University, Punjab  
**Date:** [__ December 2026]

---

## ACKNOWLEDGEMENT

It is our immense pleasure to express our deepest gratitude to all those who directly or indirectly contributed to the design, architecture, and development of this project.

We convey our sincere thanks to Chitkara University Institute of Engineering and Technology (CUIET), Punjab for providing us with the curriculum and environment to develop this comprehensive full-stack enterprise project.

We express our hearty thanks to our Project Guide, **Mr. Ashutosh Kumar**, for his continuous support, technical guidance, and constructive critiques throughout the course of this development. We also convey our sincere gratitude to **Dr. Muskan Chawla**, Course Coordinator (BEE-II), for her encouragement and valuable feedback.

We also extend our sincere appreciation to the faculty members of the Department of Computer Science and Engineering, Chitkara University, who provided valuable recommendations during evaluations.

Lastly, we thank the Almighty, our parents for their unwavering moral encouragement, and our team members who collaborated diligently to build a reliable and production-ready system.

| Dishant Soni | Nishi Dhiman | Mehak | Niyati |
| :---: | :---: | :---: | :---: |
| Roll No.: 2410990222 | Roll No.: 2410991293 | Roll No.: 2410991264 | Roll No.: 2410991298 |

---

## TABLE OF CONTENTS

* **CHAPTER 1: ABSTRACT AND KEYWORDS**
* **CHAPTER 2: INTRODUCTION TO THE PROJECT**
  * 2.1 Background
  * 2.2 Problem Statement
* **CHAPTER 3: SOFTWARE AND HARDWARE REQUIREMENT SPECIFICATION**
  * 3.1 Development Methodology
  * 3.2 Programming / Working Environment
  * 3.3 System Requirements to Run Application
* **CHAPTER 4: DATABASE ANALYSIS, DESIGN AND IMPLEMENTATION**
  * 4.1 Database Overview
  * 4.2 Database Schema / ER Diagram
  * 4.3 Database Collections, Fields & Indexing
* **CHAPTER 5: PROGRAM STRUCTURE ANALYSIS AND GUI CONSTRUCTION**
  * 5.1 System Architecture
  * 5.2 Project Folder Structure
  * 5.3 Module Description
  * 5.4 Graphical User Interface (GUI) & Client Routing
  * 5.5 REST API Endpoint Specification
  * 5.6 Project Screenshots
* **CHAPTER 6: CODE IMPLEMENTATION AND DATABASE CONNECTIONS**
  * 6.1 Back-End Architecture & Server Setup
  * 6.2 Data Models, Schemas & Validation
  * 6.3 Authentication & Role-Based Access Control (RBAC)
  * 6.4 Course & Enrollment Controller Logic
  * 6.5 Interactive Classroom, Video Protection & Quiz Engine
  * 6.6 Admin Analytics & Aggregation Pipeline
  * 6.7 Centralized Error Handling & Guard Middleware
* **CHAPTER 7: SYSTEM TESTING**
  * 7.1 Testing Methodology
  * 7.2 Test Cases & Execution Matrix
  * 7.3 API & Security Verification
* **CHAPTER 8: LIMITATIONS**
* **CHAPTER 9: CONCLUSION**
* **CHAPTER 10: FUTURE SCOPE**
* **CHAPTER 11: BIBLIOGRAPHY / REFERENCES**
* **ANNEXURES**
  * Annexure A: Source Code Repository & Branches
  * Annexure B: Sample JSON Request & Response Payloads
  * Annexure C: Environment Variables Specification
  * Annexure D: Team Contribution Matrix

---

## LIST OF FIGURES

* **Figure 4.1:** Entity-Relationship (ER) Diagram of Chitkara Wallah LMS
* **Figure 4.2:** MongoDB Atlas Cloud: Documents in the `users` collection showing password hashes and roles
* **Figure 4.3:** MongoDB Atlas Cloud: Documents in the `courses` collection with pricing and metadata
* **Figure 4.4:** MongoDB Atlas Cloud: Documents in the `enrollments` collection with compound unique indexes
* **Figure 4.5:** MongoDB Atlas Cloud: Indexes on the `courses` and `enrollments` collections
* **Figure 5.1:** Three-Tier System Architecture of Chitkara Wallah LMS
* **Figure 5.2:** Authentication & RBAC Authorization Workflow
* **Figure 5.3:** Course Enrollment & 1-Click Checkout Workflow
* **Figure 5.4:** Home Page with Exam Categories (JEE, NEET, Foundation, College)
* **Figure 5.5:** Course Catalog & Filter Interface
* **Figure 5.6:** User Registration Page with Validation
* **Figure 5.7:** User Login Page with JWT Issuance
* **Figure 5.8:** Course Details Page with Curriculum Breakdown & Pricing
* **Figure 5.9:** 1-Click Enrollment Modal
* **Figure 5.10:** Student "My Batches" Dashboard
* **Figure 5.11:** Interactive Classroom with Video Player & Syllabus Drawer
* **Figure 5.12:** Interactive Timed Quiz with Automated Evaluation
* **Figure 5.13:** Course Completion Certificate Preview
* **Figure 5.14:** Instructor Course Creation & Curriculum Builder
* **Figure 5.15:** Admin Analytics Dashboard showing Revenue & Student Registrations
* **Figure 7.1:** Register Request returning `201 Created` with JWT Token
* **Figure 7.2:** Login Request returning `200 OK` with User Claims
* **Figure 7.3:** Request without Bearer Token returning `401 Unauthorized`
* **Figure 7.4:** Student Attempting to Access Unenrolled Course returning `403 Forbidden`
* **Figure 7.5:** Course Enrollment Request returning `201 Created`
* **Figure 7.6:** Duplicate Enrollment Request rejected with `409 Conflict`
* **Figure 7.7:** Admin Analytics Aggregation Query Response
* **Figure A.1:** GitHub Repository showing commits, TypeScript setup, and branches

---

## LIST OF TABLES

* **Table 3.1:** Technologies, Libraries, and Tools Used
* **Table 3.2:** Hardware Requirements
* **Table 3.3:** Software Requirements
* **Table 4.1:** `users` Collection Schema
* **Table 4.2:** `courses` Collection Schema
* **Table 4.3:** `sections` Collection Schema
* **Table 4.4:** `lessons` Collection Schema
* **Table 4.5:** `enrollments` Collection Schema
* **Table 4.6:** Indexes Used in Chitkara Wallah Database
* **Table 5.1:** Core System Modules and Functionality
* **Table 5.2:** Front-End Client Routes
* **Table 5.3:** RESTful API Endpoints Specification
* **Table 7.1:** Test Cases and Execution Results
* **Table A.1:** Work Division and Contribution Matrix

---

## CHAPTER 1: ABSTRACT AND KEYWORDS

**Chitkara Wallah** is a modern, scalable, enterprise-grade Learning Management System (LMS) and EdTech platform built using the **MERN Stack** (MongoDB, Express.js, React, Node.js) combined with **TypeScript**. Developed for the course **Back End Engineering-II (24CSE0315)**, the project embodies advanced back-end engineering principles including secure stateless authentication, multi-tier Role-Based Access Control (RBAC), complex NoSQL schema modeling, transactional database workflows, cryptographic URL signing for stream protection, automated grading, and high-performance analytical aggregation pipelines.

The platform is designed to serve university learners and competitive exam aspirants (JEE, NEET, GATE, Foundation). Students can explore structured course catalogs, enroll through an intuitive checkout flow, access an interactive classroom equipped with custom video player controls, track lecture progress in real time, attempt timed interactive quizzes with immediate automated evaluation, and generate verifiable completion certificates. Instructors can curate syllabi, publish lessons, upload lecture notes, and track earnings, while Administrators govern platform activity, review courses, manage payouts, and analyze gross platform revenue and student onboarding trends via MongoDB aggregation pipelines.

The back-end server is implemented in Node.js and Express with a fully type-safe TypeScript architecture. Data persistence is managed on a cloud-hosted MongoDB Atlas replica set using Mongoose 8. Passwords are never stored in plain text; instead, they are salted and hashed using **bcryptjs**. Stateful sessions are replaced with cryptographically signed **JSON Web Tokens (JWT)** carrying verified identity and role claims. Strict data isolation and access boundary checks ensure students can only stream content from batches they are legally enrolled in, enforced through custom middleware guards. The front end is a responsive single-page application built with React 18, Vite, and Tailwind CSS, providing seamless state transitions and real-time feedback.

**Keywords:** MERN Stack, Node.js, Express.js, TypeScript, MongoDB Atlas, Mongoose, JWT, bcryptjs, Role-Based Access Control (RBAC), EdTech, LMS, Aggregation Pipeline, Stream Authorization, RESTful API.

---

## CHAPTER 2: INTRODUCTION TO THE PROJECT

### 2.1 Background
The digital revolution in education has transformed traditional classroom instruction into flexible, on-demand online learning environments. Scalable EdTech platforms empower learners to access high-quality pedagogy at affordable price points regardless of geographical boundaries. However, developing an enterprise-grade EdTech platform requires far more than rendering video files on a webpage; it demands a resilient, secure, and performant back-end architecture capable of handling concurrent users, guarding intellectual property against unauthorized scraping, managing course progress states, and processing enrollment transactions reliably.

**Chitkara Wallah** was conceptualized to bridge the gap between academic theory and production-grade software engineering. The application adheres to a decoupled client-server architecture:
* **Client Layer:** A single-page application (SPA) using React 18, Vite, and Tailwind CSS that delivers low-latency navigation, mobile responsiveness, and rich UI interactions.
* **Server Layer:** An Express.js and TypeScript REST API that coordinates business logic, authentication, cryptographic stream validation, authorization checks, and database operations.
* **Database Layer:** A cloud-native MongoDB Atlas database utilizing Mongoose for schema enforcement, relationship population, and multi-stage aggregation queries.

### 2.2 Problem Statement
Many contemporary open-source or educational LMS prototypes suffer from fundamental structural and security flaws:
1. **Weak or Missing Access Control:** Video URLs and lecture materials are frequently left public or can be accessed simply by guessing sequential IDs, allowing unenrolled users to steal course materials.
2. **Monolithic or Weakly Typed Back Ends:** JavaScript back ends without type guarantees often encounter runtime `TypeError` issues during data parsing, resulting in server crashes.
3. **Absence of Real-World Multi-Role Workflows:** Most basic academic projects model only a single user role, ignoring the real-world operational divide between **Students**, **Instructors**, and **Administrators**.
4. **Lack of Automated Evaluation & Progress Analytics:** Learning progress is either untracked or stored naively on client-side state without persistence, losing completion history across devices.

### Objectives of Chitkara Wallah:
1. Build a robust, type-safe RESTful API in **Node.js, Express, and TypeScript**.
2. Design and deploy a normalized yet efficient **MongoDB Atlas** database model with compound unique indexes preventing race conditions or duplicate enrollments.
3. Implement stateless **JWT Authentication** and granular **Role-Based Access Control (RBAC)** across Student, Instructor, and Admin privileges.
4. Protect course content via an **Enrollment Guard Middleware** that verifies valid purchase records before streaming educational content.
5. Engineer an **Interactive Classroom** supporting custom video streaming controls, lecture progress checkpoints, and timed self-grading quizzes.
6. Provide analytical reporting for platform administrators using **MongoDB Aggregation Pipelines**.
7. Establish centralized error handling, request logging, and secure cross-origin resource sharing (CORS).

---

## CHAPTER 3: SOFTWARE AND HARDWARE REQUIREMENT SPECIFICATION

### 3.1 Development Methodology
The system was engineered using an iterative, component-driven development methodology. The back-end domain models, routes, and security middleware were implemented and verified first using automated test scripts and API clients, followed by front-end integration.

* **Requirements Gathering:** Identifying user journeys for Students (browse, enroll, watch, test), Instructors (create course, upload lessons), and Admins (analytics, approvals).
* **API-First Design:** Specifying RESTful endpoints with consistent JSON request/response formats and standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`).
* **Database Indexing Strategy:** Proactively establishing compound unique indexes on enrollment records to eliminate double-purchases at the database engine level.
* **Version Control & Quality:** Git repository management using feature branches, pull request reviews, and TypeScript compilation checks.

### 3.2 Programming / Working Environment
Table 3.1: Technologies and tools used

| Category | Technology / Tool | Purpose |
| :--- | :--- | :--- |
| **Programming Language** | TypeScript, JavaScript (ES2022) | Full-stack end-to-end type safety |
| **Back-End Runtime** | Node.js (v18+ LTS) | Asynchronous event-driven JavaScript runtime |
| **Web Server Framework** | Express.js 4.x / 5.x | REST API routing, middleware chaining |
| **Cloud Database** | MongoDB Atlas (Replica Set) | Managed cloud document store |
| **Object Data Modeling** | Mongoose 8.x | Schemas, validation, indexes, aggregation |
| **Security & Auth** | `jsonwebtoken`, `bcryptjs` | JWT issuance/verification, salt-hashed passwords |
| **Document / PDF Generation** | PDFKit | Automated certificate creation |
| **Front-End Framework** | React 18, Vite | Component-driven UI, fast module bundling |
| **Styling & Icons** | Tailwind CSS, Lucide React | Utility-first responsive design, modern icon set |
| **HTTP Client** | Axios | API communication with Bearer token interceptors |
| **Development & Testing** | VS Code, Thunder Client, Postman | Code authoring, REST endpoint verification |

### 3.3 System Requirements to Run Application
Table 3.2: Hardware requirements

| Component | Minimum Specification | Recommended Specification |
| :--- | :--- | :--- |
| **Processor** | Dual-Core 2.0 GHz Intel / AMD | Quad-Core 2.5 GHz+ (i5 / Ryzen 5 / Apple Silicon) |
| **System Memory (RAM)** | 4 GB | 8 GB or 16 GB DDR4/DDR5 |
| **Storage Space** | 2 GB free disk space | 5 GB SSD free storage |
| **Network Interface** | Active Internet Connection | Stable Broadband (for Atlas cloud connectivity) |
| **Display Resolution** | 1366 x 768 | 1920 x 1080 (Full HD) |

Table 3.3: Software requirements

| Software | Requirement |
| :--- | :--- |
| **Operating System** | Windows 10/11, Linux (Ubuntu 20.04+), or macOS |
| **Node.js Environment** | Node.js v18.0.0 or higher with npm v9.0.0+ |
| **Cloud Database Account** | MongoDB Atlas Free Cluster (M0 Sandbox or higher) |
| **Web Browser** | Google Chrome (v100+), Mozilla Firefox, or Microsoft Edge |
| **Code Editor** | Visual Studio Code with ESLint and Prettier plugins |

---

## CHAPTER 4: DATABASE ANALYSIS, DESIGN AND IMPLEMENTATION

### 4.1 Database Overview
**Chitkara Wallah** uses **MongoDB**, a high-performance document-oriented NoSQL database hosted on **MongoDB Atlas Cloud**. MongoDB was chosen because educational content is hierarchical and multifaceted: a single course is divided into multiple sequential sections, each containing heterogeneous lessons (video lectures, quizzes with option arrays, downloadable PDF notes, or assignments). Storing such semi-structured data in JSON/BSON format mirrors application domain objects directly, avoiding costly multi-table joins while maintaining schema validation through **Mongoose ODM**.

### 4.2 Database Schema / ER Diagram
The system adopts a hybrid relational-referencing approach:
* A **User** can be an author of many **Courses** (1-to-many relationship via `instructorId`).
* A **Course** has many **Sections**, which in turn contain many **Lessons** (1-to-many referenced hierarchy).
* A **User** enrolls in many **Courses** through the **Enrollment** collection (many-to-many relationship resolved through an associative collection).
* Individual progress is tracked in **LessonProgress** and quiz outcomes in **QuizAttempt**, referencing both `userId` and `lessonId`.

```
           +-----------------------------+
           |            USER             |
           +-----------------------------+
           | _id (PK, ObjectId)          |
           | name: String                |
           | email: String (Unique)      |
           | passwordHash: String        |
           | role: Enum (student/inst/adm|
           | avatar: String              |
           | payoutDetails: Object       |
           +-----------------------------+
                 | 1                 | 1
                 |                   |
                 | creates           | makes
                 |                   |
                 v *                 v *
+--------------------------+   +-----------------------------+
|          COURSE          |   |         ENROLLMENT          |
+--------------------------+   +-----------------------------+
| _id (PK, ObjectId)       |   | _id (PK, ObjectId)          |
| instructorId (FK->User)  |<==| courseId (FK->Course)       |
| title: String            |   | userId (FK->User)           |
| slug: String (Unique)    |   | paymentId: String           |
| price, discountPrice     |   | progressPercent: Number     |
| category, level, exam    |   | certificateIssued: Boolean  |
| status: Enum             |   +-----------------------------+
+--------------------------+         [Unique: courseId+userId]
       | 1
       | contains
       v *
+--------------------------+
|         SECTION          |
+--------------------------+
| _id (PK, ObjectId)       |
| courseId (FK->Course)    |
| title: String            |
| order: Number            |
+--------------------------+
       | 1
       | contains
       v *
+------------------------------------------+
|                  LESSON                  |
+------------------------------------------+
| _id (PK, ObjectId)                       |
| sectionId (FK->Section)                  |
| courseId (FK->Course)                    |
| title: String                            |
| type: Enum (video, quiz, notes, assign)  |
| streamUrl / videoKey: String             |
| durationSec: Number                      |
| isPreview: Boolean                       |
| quizQuestions: Array of Subdocuments     |
+------------------------------------------+
```
*Figure 4.1: Entity-Relationship (ER) Diagram of Chitkara Wallah LMS*

### 4.3 Database Collections, Fields & Indexing

#### Table 4.1: `users` collection
| Field | Type | Rules & Validation |
| :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key, generated automatically |
| `name` | String | Required, trimmed |
| `email` | String | Required, unique index, lowercase, trimmed |
| `passwordHash` | String | Required, bcrypt hash (never plain text) |
| `role` | String | Enum: `['student', 'instructor', 'admin']`, default: `'student'` |
| `avatar` | String | Optional avatar image URL |
| `payoutDetails` | Subdocument | Bank name, account number, IFSC/UPI (for instructors) |
| `createdAt`, `updatedAt` | Date | Managed by `{ timestamps: true }` |

#### Table 4.2: `courses` collection
| Field | Type | Rules & Validation |
| :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key |
| `instructorId` | ObjectId | Required, references `User` model, indexed |
| `title` | String | Required, trimmed, indexed |
| `slug` | String | Required, unique index, lowercase URL identifier |
| `price`, `discountPrice`| Number | Non-negative numeric values |
| `category` | String | Required, indexed (e.g., JEE, NEET, Foundation) |
| `level` | String | Enum: `['Beginner', 'Class 11', 'Class 12', 'Dropper', ...]` |
| `status` | String | Enum: `['draft', 'pending_review', 'published', 'rejected']` |
| `avgRating`, `reviewCount`| Number | Aggregated rating metrics |
| `features`, `learningOutcomes` | Array of String | Bulleted descriptive metadata |

#### Table 4.3: `sections` collection
| Field | Type | Rules & Validation |
| :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key |
| `courseId` | ObjectId | Required, references `Course`, indexed |
| `title` | String | Required, trimmed section title (e.g., "Physics: Kinematics") |
| `order` | Number | Required, defines presentation sequence |

#### Table 4.4: `lessons` collection
| Field | Type | Rules & Validation |
| :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key |
| `sectionId` | ObjectId | Required, references `Section`, indexed |
| `courseId` | ObjectId | Required, references `Course`, indexed |
| `title` | String | Required, trimmed |
| `type` | String | Enum: `['video', 'quiz', 'assignment', 'notes']` |
| `streamUrl` | String | Secure video endpoint |
| `durationSec` | Number | Playback duration in seconds |
| `isPreview` | Boolean | Default `false` (if `true`, unenrolled students can watch) |
| `quizQuestions` | Array | Embedded questions with options, answers & explanations |

#### Table 4.5: `enrollments` collection
| Field | Type | Rules & Validation |
| :--- | :--- | :--- |
| `_id` | ObjectId | Primary Key |
| `courseId` | ObjectId | Required, references `Course` |
| `userId` | ObjectId | Required, references `User` |
| `paymentId` | String | Required payment transaction reference |
| `amountPaid` | Number | Required financial record |
| `progressPercent` | Number | Dynamic progress (0 to 100%) |
| `completedAt` | Date | Timestamp of final lesson completion |
| `certificateIssued` | Boolean | Default `false` |
| `certificateId` | String | Unique verifiable certificate UUID |

#### Table 4.6: Indexes used in Chitkara Wallah Database
| Collection | Index Key | Index Type | Reason / Query Optimization |
| :--- | :--- | :--- | :--- |
| `users` | `{ email: 1 }` | Unique | Prevents duplicate accounts; $O(1)$ login queries |
| `courses` | `{ slug: 1 }` | Unique | Clean, readable SEO URLs |
| `courses` | `{ category: 1, status: 1 }`| Compound | Fast catalog filtering for published courses |
| `sections` | `{ courseId: 1, order: 1 }` | Compound | Fetches curriculum in correct sequential order |
| `lessons` | `{ sectionId: 1, order: 1 }`| Compound | Displays lessons in sequence inside section |
| `enrollments` | `{ courseId: 1, userId: 1 }` | Compound Unique | **Critical:** Guarantees a student cannot enroll twice |
| `enrollments` | `{ userId: 1 }` | Single Field | Instant loading of student's "My Batches" dashboard |

---

## CHAPTER 5: PROGRAM STRUCTURE ANALYSIS AND GUI CONSTRUCTION

### 5.1 System Architecture
Chitkara Wallah implements a decoupled, modern three-tier web architecture:
1. **Presentation Layer (React SPA):** Runs inside the user's browser, handling routing, theme toggles, playback controls, and client-side validation.
2. **Application Layer (Node.js & Express):** Serves as the central API gateway. It validates request payloads, executes RBAC guards, signs secure streams, and orchestrates database transactions.
3. **Data Layer (MongoDB Atlas):** Maintains persistent collections, applies schema validators, and executes analytical aggregation queries.

```
+-------------------------------------------------------------------+
|                        CLIENT BROWSER (UI)                        |
|   React 18 + TypeScript + Vite + Tailwind CSS + Axios Interceptor  |
+-------------------------------------------------------------------+
                                  |
                                  | HTTP / JSON + Bearer JWT
                                  v
+-------------------------------------------------------------------+
|                     EXPRESS 4/5 REST API GATEWAY                  |
|  CORS Middleware | Morgan Logger | express.json() Body Parser     |
+-------------------------------------------------------------------+
          |                                       |
    [Public Routes]                        [Protected Routes]
  /api/courses (Catalog)                 authenticate Middleware
  /api/auth/login, register                      |
                                          [RBAC Role Guard]
                                  student | instructor | admin
                                                 |
                                     [Enrollment Guard]
                                  verifyCourseEnrollment
                                                 |
                                                 v
+-------------------------------------------------------------------+
|                 CONTROLLERS & BUSINESS LOGIC LAYER                |
|  Auth | Course | Enrollment | Classroom Video | Quiz | Analytics  |
+-------------------------------------------------------------------+
                                  |
                                  | Mongoose ODM 8.x
                                  v
+-------------------------------------------------------------------+
|                 MONGODB ATLAS (MANAGED CLOUD REPLICA)             |
|   Collections: users, courses, sections, lessons, enrollments     |
+-------------------------------------------------------------------+
```
*Figure 5.1: System Architecture of Chitkara Wallah LMS*

### 5.2 Project Folder Structure
```text
BEE Project/
├── server/
│   ├── src/
│   │   ├── config/          # db.ts (MongoDB connection), redis.ts
│   │   ├── controllers/     # auth, course, enrollment, lesson, quiz,
│   │   │                    # instructor, admin, certificate controllers
│   │   ├── middleware/      # auth.ts (JWT), roleGuard.ts, enrollmentGuard.ts
│   │   ├── models/          # User, Course, Section, Lesson, Enrollment,
│   │   │                    # LessonProgress, QuizAttempt, Review schemas
│   │   ├── routes/          # auth, course, enrollment, lesson, quiz,
│   │   │                    # admin, instructor, certificate routes
│   │   ├── seed/            # seedData.ts (sample courses, batches, quizzes)
│   │   ├── services/        # signer.service.ts (HMAC-SHA256 video signing),
│   │   │                    # certificate.service.ts (PDFKit engine)
│   │   ├── app.ts           # Express setup, middleware & route mounting
│   │   └── server.ts        # Server entry point & DB connection bootstrap
│   ├── package.json
│   └── tsconfig.json
│
├── client/
│   ├── src/
│   │   ├── api/             # axios.ts (interceptors with token injection)
│   │   ├── components/      # Navbar, Footer, VideoPlayer, QuizModal,
│   │   │                    # CourseCard, SyllabusDrawer, ProtectedRoute
│   │   ├── context/         # AuthContext.tsx, CartContext.tsx
│   │   ├── pages/           # Home, Courses, CourseDetail, Classroom,
│   │   │                    # MyBatches, Login, Register, AdminDashboard,
│   │   │                    # InstructorStudio, CertificateView
│   │   ├── App.tsx          # Client routing & layout configuration
│   │   └── main.tsx         # React root mounting
│   ├── package.json
│   └── vite.config.ts
├── README.md
└── package.json             # Root workspace management
```

### 5.3 Module Description
Table 5.1: Core modules and functionality

| Module Name | Detailed Functionality |
| :--- | :--- |
| **Authentication & RBAC** | User registration, password encryption with bcrypt, JWT token generation, role verification (`student`, `instructor`, `admin`), session persistence. |
| **Course Catalog & Search** | Full-text and category-based filtering (Class 11, Class 12, JEE, NEET, Foundation), syllabus previews, pricing calculations. |
| **Checkout & Enrollment** | 1-Click checkout modal, simulated instant payment processing, duplicate enrollment prevention via compound indexes, automatic batch enrollment. |
| **Classroom & Video Player**| Custom HTML5 player, signed stream authorization, theater mode, playback speed controls, real-time timestamp checkpoints. |
| **Interactive Quizzes** | Section-based timed assessments, multiple choice options, instant score calculation, explanation review, and attempt recording. |
| **Student Dashboard** | "My Batches" portal displaying active enrolled courses, percentage progress bars, completed modules, and certificate download. |
| **Instructor Studio** | Curriculum authoring, module/lesson ordering, draft/publishing lifecycle management, revenue earnings summary. |
| **Admin Analytics Panel** | Aggregation pipelines reporting total platform revenue, total registered students, course enrollment distributions, and pending course approvals. |

### 5.4 Graphical User Interface (GUI) & Client Routing
Table 5.2: Client routes

| Route Path | Page Component | Access Level | Description |
| :--- | :--- | :--- | :--- |
| `/` | `Home` | Public | Hero banner, popular batches, value proposition |
| `/courses` | `CourseCatalog` | Public | Explore courses with category and level filters |
| `/courses/:slug` | `CourseDetails` | Public | Course details, faculty intro, syllabus, price |
| `/login` | `Login` | Public | Email and password authentication form |
| `/register` | `Register` | Public | Account creation with role selection |
| `/my-batches` | `MyBatches` | Authenticated | Enrolled courses with real-time progress bars |
| `/learn/:courseId`| `Classroom` | Enrolled Only | Video lectures, syllabus drawer, quiz drawer |
| `/instructor` | `InstructorStudio`| Instructor Role | Course builder, curriculum organizer, payouts |
| `/admin` | `AdminDashboard` | Admin Role Only | Platform revenue metrics and user management |

### 5.5 REST API Endpoint Specification
Table 5.3: REST API endpoints

| HTTP Method | Route Endpoint | Middleware / Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server uptime and health status |
| `POST` | `/api/auth/register` | Public | Register new user; returns JWT token & user object |
| `POST` | `/api/auth/login` | Public | Authenticates credentials; returns JWT token |
| `GET` | `/api/auth/me` | Authenticated | Retrieves current authenticated profile |
| `GET` | `/api/courses` | Public | Fetches published courses with optional filtering |
| `GET` | `/api/courses/:id` | Public | Fetches complete course syllabus and details |
| `POST` | `/api/enroll` | Authenticated | Enrolls user in batch; creates enrollment record |
| `GET` | `/api/enrollments/my` | Authenticated | Retrieves all batches owned by logged-in student |
| `GET` | `/api/learn/:courseId`| Authenticated + Enrollment Guard | Authorizes classroom access and curriculum streams |
| `POST` | `/api/progress/update` | Authenticated + Enrollment Guard | Records lesson completion and recomputes progress % |
| `POST` | `/api/quizzes/submit` | Authenticated + Enrollment Guard | Evaluates quiz submission and records score |
| `GET` | `/api/certificates/:id`| Authenticated | Generates dynamic completion certificate |
| `GET` | `/api/admin/analytics`| Admin Role Guard | MongoDB aggregation analytics for revenue & users |

---

## CHAPTER 6: CODE IMPLEMENTATION AND DATABASE CONNECTIONS

### 6.1 Back-End Architecture & Server Setup
The back end is configured in `server/src/app.ts` and initialized in `server/src/server.ts`. It establishes an Express application wrapped with CORS, URL-encoded parsers, JSON body parsers, and mounts resource routes.

```typescript
// server/src/config/db.ts - Cloud MongoDB Connection
import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI || '';
    const conn = await mongoose.connect(mongoUri);
    console.log(`[Database] MongoDB Atlas Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`[Database Error] Connection failed: ${error.message}`);
    process.exit(1);
  }
};
```

### 6.2 Data Models, Schemas & Validation
Mongoose models enforce data integrity, types, and uniqueness before writing to the database:

```typescript
// server/src/models/Enrollment.ts - Compound Unique Index Example
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IEnrollment extends Document {
  courseId: Types.ObjectId;
  userId: Types.ObjectId;
  paymentId: string;
  amountPaid: number;
  enrolledAt: Date;
  progressPercent: number;
  certificateIssued: boolean;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    paymentId: { type: String, required: true },
    amountPaid: { type: Number, required: true, default: 0 },
    enrolledAt: { type: Date, default: Date.now },
    progressPercent: { type: Number, default: 0 },
    certificateIssued: { type: Boolean, default: false }
  },
  { timestamps: true }
);

// Compound Unique Index: Strictly prevents duplicate enrollments
EnrollmentSchema.index({ courseId: 1, userId: 1 }, { unique: true });

export const Enrollment = mongoose.model<IEnrollment>('Enrollment', EnrollmentSchema);
```

### 6.3 Authentication & Role-Based Access Control (RBAC)
User passwords are encrypted using `bcryptjs` with a cost factor (salt rounds) of 10. Authentication uses JWT tokens signed with a server secret.

```typescript
// server/src/middleware/auth.ts - JWT Token Authentication
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: { id: string; role: string; email: string };
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    req.user = { id: decoded.id, role: decoded.role, email: decoded.email };
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token is invalid or expired.' });
  }
};
```

```typescript
// server/src/middleware/roleGuard.ts - RBAC Middleware
import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.js';

export const requireRole = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You lack necessary permissions for this action.'
      });
    }
    next();
  };
};
```

### 6.4 Content Protection: Enrollment Guard Middleware
To protect intellectual property, the `verifyCourseEnrollment` middleware ensures that only users who have purchased the course (or instructors/admins) can receive curriculum lesson contents:

```typescript
// server/src/middleware/enrollmentGuard.ts
import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.js';
import { Enrollment } from '../models/Enrollment.js';

export const verifyCourseEnrollment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const courseId = req.params.courseId || req.body.courseId;

    // Admin & instructors bypass student enrollment check
    if (req.user?.role === 'admin' || req.user?.role === 'instructor') {
      return next();
    }

    const enrollment = await Enrollment.findOne({ courseId, userId });
    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: 'Access Denied: You must be enrolled in this batch to access classroom content.'
      });
    }

    next();
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

### 6.5 Admin Analytics & MongoDB Aggregation Pipeline
Platform metrics are computed via a high-performance MongoDB aggregation pipeline using `$facet`, `$group`, and `$project`:

```typescript
// server/src/controllers/admin.controller.ts - Analytics Aggregation
export const getAdminAnalytics = async (req: Request, res: Response) => {
  try {
    const [analytics] = await Enrollment.aggregate([
      {
        $facet: {
          revenueMetrics: [
            {
              $group: {
                _id: null,
                totalGrossRevenue: { $sum: '$amountPaid' },
                totalEnrollmentsCount: { $sum: 1 },
                avgOrderValue: { $avg: '$amountPaid' }
              }
            }
          ],
          courseWiseEnrollments: [
            {
              $group: {
                _id: '$courseId',
                enrollmentCount: { $sum: 1 },
                courseRevenue: { $sum: '$amountPaid' }
              }
            },
            { $sort: { enrollmentCount: -1 } },
            { $limit: 5 }
          ]
        }
      }
    ]);

    res.status(200).json({ success: true, analytics });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

---

## CHAPTER 7: SYSTEM TESTING

### 7.1 Testing Methodology
The system underwent rigorous multi-level verification:
1. **API Functional Testing:** All endpoints were validated using Thunder Client and Postman, asserting response status codes, header structures, and JSON payload contracts.
2. **Security & Boundary Testing:** Routes were probed with missing tokens, expired tokens, tampered signatures, and incorrect role claims to confirm proper denial of access.
3. **Database Constraint Testing:** Rapid duplicate enrollments were submitted to ensure the compound unique index successfully blocked duplicate records.
4. **End-to-End Integration Testing:** Executing student checkout, viewing batch lessons, submitting quiz answers, and generating completion certificates in the browser.

### 7.2 Test Cases & Execution Matrix
Table 7.1: System test cases and outcomes

| Test ID | Test Scenario / Operation | Input / Condition | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC01** | User Registration | Valid name, email, password | `201 Created` with JWT token and user profile | **Pass** |
| **TC02** | Duplicate Registration | Existing registered email | `409 Conflict` ("Email already registered") | **Pass** |
| **TC03** | User Login | Valid email and password | `200 OK` with signed JWT token | **Pass** |
| **TC04** | Invalid Password Login | Correct email, wrong password | `401 Unauthorized` ("Invalid credentials") | **Pass** |
| **TC05** | Unauthorized Route Access | `GET /api/enrollments/my` without token | `401 Unauthorized` ("No token provided") | **Pass** |
| **TC06** | Course Catalog Retrieval | `GET /api/courses` | `200 OK` returning list of published batches | **Pass** |
| **TC07** | Course Enrollment | Valid `courseId` with token | `201 Created` with new Enrollment document | **Pass** |
| **TC08** | Duplicate Enrollment Guard | Re-enrolling in purchased batch | `409 Conflict` (Compound index rejection) | **Pass** |
| **TC09** | Classroom Access (Enrolled) | `GET /api/learn/:id` by enrolled student | `200 OK` with video links and curriculum | **Pass** |
| **TC10** | Classroom Access (Unenrolled)| `GET /api/learn/:id` by unenrolled user | `403 Forbidden` ("Access Denied") | **Pass** |
| **TC11** | Lesson Progress Update | Mark video completed | `200 OK` with updated `progressPercent` | **Pass** |
| **TC12** | Quiz Submission | Submit answers for assessment | `200 OK` with score, percentage, and passed boolean | **Pass** |
| **TC13** | Admin Route by Student | Student accessing `/api/admin/*` | `403 Forbidden` ("Insufficient permissions") | **Pass** |
| **TC14** | Admin Analytics View | Admin accessing `/api/admin/analytics`| `200 OK` with aggregated revenue data | **Pass** |
| **TC15** | Unknown Route Handling | `GET /api/unknown-endpoint` | `404 Not Found` clean JSON error | **Pass** |

---

## CHAPTER 8: LIMITATIONS

While Chitkara Wallah delivers a complete, production-grade learning experience, the following limitations are recognized:
1. **Local Server Deployment:** Currently running on local Node.js runtime with cloud database connectivity; deployment to distributed infrastructure (AWS ECS / Vercel / Render) remains in progress.
2. **Payment Gateway Integration:** Payment checkout operates via simulated transaction IDs rather than live third-party webhooks (e.g., Razorpay / Stripe).
3. **Video Transcoding:** Video lectures are currently streamed as direct MP4/H.264 streams; dynamic multi-bitrate HLS adaptive streaming (360p, 720p, 1080p) is not yet active.
4. **Token Storage:** The JWT token is maintained in browser `localStorage`. Storing tokens in `httpOnly`, `secure` cookies would offer superior resistance against cross-site scripting (XSS).
5. **No Password Reset via Email:** Forgotten passwords cannot currently be reset via automated SMTP/SendGrid email links.

---

## CHAPTER 9: CONCLUSION

The **Chitkara Wallah LMS** project was successfully designed, developed, and evaluated as a modern full-stack web application for the course **Back End Engineering-II (24CSE0315)**. All core academic and practical benchmarks were accomplished:
* **Engineering Rigor:** Built with **TypeScript** across client and server, guaranteeing static type safety and eliminating runtime structural exceptions.
* **Database Modeling:** Implemented a cloud-hosted MongoDB Atlas database utilizing Mongoose ODM, with complex relationships, compound unique indexes, and multi-stage aggregation pipelines.
* **Security & Access Control:** Realized stateless authentication via **JWT** and cryptographic password encryption with **bcryptjs**, alongside granular **Role-Based Access Control (RBAC)** separating Student, Instructor, and Admin privileges.
* **Business Workflow Integration:** Engineered an enrollment engine that protects video content through an Enrollment Guard middleware, an interactive classroom with custom player controls, timed quizzes, and automatic completion certificates.

The project provided the team with valuable practical experience in constructing modern scalable back-end services, designing clean RESTful contracts, and collaborating via Git and GitHub.

---

## CHAPTER 10: FUTURE SCOPE

1. **Adaptive Bitrate Video Streaming (HLS):** Integrating FFmpeg workers to transcode source videos into HLS (.m3u8) streams for seamless playback on varying internet bandwidths.
2. **Production Payment Gateway:** Integrating Razorpay or Stripe Webhooks with automated signature verification for live financial settlement.
3. **Real-Time Live Doubt Clearing:** Introducing WebSockets (`Socket.IO`) to enable live classroom chat and real-time doubt resolution drawers.
4. **AI-Powered Study Assistant:** Embedding a fine-tuned LLM assistant to answer student questions based on lecture transcripts.
5. **CI/CD & Cloud Containerization:** Automated deployment using Docker containers orchestrated on AWS Elastic Kubernetes Service (EKS).

---

## CHAPTER 11: BIBLIOGRAPHY / REFERENCES

[1] Node.js Foundation, *Node.js v18 LTS Documentation*, https://nodejs.org/docs/  
[2] Express.js, *Express 4/5 Routing and Middleware Guide*, https://expressjs.com/  
[3] MongoDB Inc., *The MongoDB Manual & Aggregation Pipeline Quick Reference*, https://www.mongodb.com/docs/  
[4] Mongoose ODM, *Mongoose Schemas, Validation and Population Documentation*, https://mongoosejs.com/docs/  
[5] M. Jones, J. Bradley, N. Sakimura, *JSON Web Token (JWT) RFC 7519*, IETF, 2015. https://datatracker.ietf.org/doc/html/rfc7519  
[6] N. Provos and D. Mazieres, *A Future-Adaptable Password Scheme (bcrypt)*, USENIX Annual Technical Conference, 1999.  
[7] OWASP Foundation, *REST Security Cheat Sheet & Password Storage Guidance*, https://cheatsheetseries.owasp.org/  
[8] TypeScript Team, *TypeScript Language Specification*, Microsoft, https://www.typescriptlang.org/  
[9] React Team, *React 18 Architecture and Hooks Reference*, Meta Platforms, https://react.dev/  
[10] Tailwind Labs, *Tailwind CSS Utility-First Styling Framework*, https://tailwindcss.com/  

---

## ANNEXURES

### Annexure A: Source Code Repository & Branches
* **GitHub Repository URL:** https://github.com/D1i2s3/Chitkara-Wallah-LMS.git
* **Primary Branches:** `main` (Production Release), `dev` (Active Integration)

### Annexure B: Sample JSON Request and Response Payloads

#### 1. User Registration:
* **Request:** `POST /api/auth/register`
```json
{
  "name": "Dishant Soni",
  "email": "dishant@chitkara.edu.in",
  "password": "Password@123",
  "role": "student"
}
```
* **Response (`201 Created`):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6745b102e4b0a1b2c3d4e901",
    "name": "Dishant Soni",
    "email": "dishant@chitkara.edu.in",
    "role": "student"
  }
}
```

#### 2. Course Enrollment:
* **Request:** `POST /api/enroll` (Header: `Authorization: Bearer <jwt>`)
```json
{
  "courseId": "6745b205e4b0a1b2c3d4e908",
  "paymentId": "PAY_TXN_9876543210"
}
```
* **Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Enrolled successfully in batch!",
  "enrollment": {
    "_id": "6745b310e4b0a1b2c3d4e915",
    "courseId": "6745b205e4b0a1b2c3d4e908",
    "userId": "6745b102e4b0a1b2c3d4e901",
    "progressPercent": 0,
    "certificateIssued": false
  }
}
```

### Annexure C: Environment Variables Specification
* **Server Variables (`server/.env`):**
  * `PORT` : Server port number (default `5000`)
  * `MONGO_URI` : Cloud MongoDB Atlas connection string
  * `JWT_SECRET` : Secret key used for cryptographic token signing
  * `JWT_EXPIRY` : Token lifespan (e.g., `7d`)
  * `CLIENT_URL` : Whitelisted frontend URL for CORS policy (`http://localhost:5173`)
* **Client Variables (`client/.env`):**
  * `VITE_API_URL` : Base endpoint pointing to Express REST API

### Annexure D: Team Contribution Matrix
Table A.1: Work division and team contributions

| Team Member | Roll Number | Key Engineering Contributions |
| :--- | :--- | :--- |
| **Dishant Soni** *(Team Leader)* | 2410990222 | Full-stack TypeScript architecture, MongoDB Atlas cloud setup, JWT authentication, RBAC authorization middleware, course & enrollment controllers, aggregation analytics, API route consolidation. |
| **Nishi Dhiman** | 2410991293 | 1-Click checkout flow, payment transaction modeling, enrollment verification middleware, batch catalog filtering. |
| **Mehak** | 2410991264 | Video player controls, video stream authorization, lecture progress tracking service, timed quiz grading engine. |
| **Niyati** | 2410991298 | Responsive UI design system (Tailwind CSS), interactive classroom drawer, certificate generation UI, student dashboard ("My Batches"). |
