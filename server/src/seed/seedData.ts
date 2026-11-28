import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB, closeDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Section } from '../models/Section.js';
import { Lesson } from '../models/Lesson.js';
import { Enrollment } from '../models/Enrollment.js';
import { LessonProgress } from '../models/LessonProgress.js';

// Comprehensive Database Seeder for authentic Chitkara Wallah batches
// Authored by Dishant Soni (Roll: 2410990222)
import mongoose from 'mongoose';

dotenv.config();

export const seedDatabase = async (autoClose = true) => {
  console.log('🌱 Seeding Chitkara Wallah Database with authentic PW-style batches...');
  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }

  // Clean existing collections
  await Promise.all([
    User.deleteMany({}),
    Course.deleteMany({}),
    Section.deleteMany({}),
    Lesson.deleteMany({}),
    Enrollment.deleteMany({}),
    LessonProgress.deleteMany({})
  ]);

  const salt = await bcrypt.genSalt(10);
  const adminPassword = await bcrypt.hash('Admin@123', salt);
  const instructorPassword = await bcrypt.hash('Instructor@123', salt);
  const studentPassword = await bcrypt.hash('Student@123', salt);

  // 1. Seed Users
  const admin = await User.create({
    name: 'CW Admin Team',
    email: 'admin@edulearn.com',
    phone: '9876543210',
    passwordHash: adminPassword,
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80'
  });

  const instructor = await User.create({
    name: 'Alakh Pandey Sir',
    email: 'instructor@edulearn.com',
    phone: '9876543211',
    passwordHash: instructorPassword,
    role: 'instructor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    payoutDetails: {
      bankName: 'HDFC Bank',
      accountNumber: '50100438927110',
      ifscOrUpi: 'alakh@okhdfcbank',
      accountHolderName: 'Alakh Pandey'
    }
  });

  const student = await User.create({
    name: 'Dishant Soni',
    email: 'student@edulearn.com',
    phone: '9877654335',
    passwordHash: studentPassword,
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80'
  });

  console.log('✅ Created Demo Users (Admin, Instructor, Student)');

  // 2. Seed Courses
  // Course 1: Lakshya NEET 360
  const neetCourse = await Course.create({
    instructorId: instructor._id,
    title: 'Lakshya NEET 360 - For 12th & Dropper Aspirants',
    slug: 'lakshya-neet-360-dropper-batch',
    subtitle: "Complete Biology, Physics & Chemistry revision with India's top medical faculties.",
    description: "The flagship medical preparation batch trusted by over 500,000 NEET aspirants across Bharat. Comprehensive syllabus coverage with NCERT punch books, daily DPPs, and chapterwise mindmaps.",
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    price: 3999,
    discountPrice: 1999,
    category: 'NEET',
    level: 'Class 12',
    targetExam: 'NEET UG 2026',
    status: 'published',
    avgRating: 4.9,
    reviewCount: 14820,
    enrollCount: 28450,
    features: [
      'Tracker 360 & Mindmaps',
      'Practice Sheets & Pitara',
      'Infinite Practice & Pitara',
      'NCERT Punch Books',
      'FREE Abhyaas Test Series',
      'Chapterwise BluePrints & Mindmaps'
    ],
    learningOutcomes: [
      'Master Complete Class 11 & 12 NCERT Biology line-by-line',
      'High-speed physics numerical problem solving tricks',
      'Organic and Inorganic Chemistry reaction roadmaps',
      'Full-length NEET mock simulations with all-India rank analysis'
    ],
    requirements: ['Class 11 Science background', 'Dedication for 6-8 hours daily self-study']
  });

  // Course 2: Arjuna JEE 2026
  const jeeCourse = await Course.create({
    instructorId: instructor._id,
    title: 'Arjuna JEE 2026 - Main & Advanced Ultimate Batch',
    slug: 'arjuna-jee-2026-main-advanced',
    subtitle: 'From fundamental concepts to Olympiad & Advanced level problem solving.',
    description: 'The proven pathway to IITs and NITs. Master Physics, Chemistry, and Mathematics with Alakh Sir and the Chitkara Wallah star team.',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&q=80',
    price: 4999,
    discountPrice: 2499,
    category: 'IIT JEE',
    level: 'Class 11',
    targetExam: 'JEE Advanced 2026',
    status: 'published',
    avgRating: 4.9,
    reviewCount: 19520,
    enrollCount: 35120,
    features: [
      'Daily 3 Live Lectures + Video Archives',
      'Daily Practice Problems (DPP) with Instant Solutions',
      'Ranker Test Series with Video Solutions',
      '24x7 AI & Guru Doubt Resolution'
    ],
    learningOutcomes: [
      'Deep conceptual clarity in Mechanics, Electrodynamics & Optics',
      'Calculus, Algebra & Coordinate Geometry mastery',
      'Time management and negative marking avoidance techniques'
    ],
    requirements: ['Passionate about engineering & problem solving']
  });

  // Course 3: Chitkara Super Coders (B.Tech CSE)
  const cseCourse = await Course.create({
    instructorId: instructor._id,
    title: 'Chitkara Super Coders: Full-Stack MERN & High-Scale Systems',
    slug: 'chitkara-super-coders-mern-systems',
    subtitle: 'Production-ready MERN, BullMQ background queues, video streaming & DSA 450 Sheet.',
    description: 'The ultimate software engineering placement batch built by engineers for engineers. Covers layered MVC/DDD architectures, HLS video streaming, S3 signed URLs, Docker, and interview mastery.',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    price: 5999,
    discountPrice: 2999,
    category: 'B.Tech CSE',
    level: 'Beginner',
    targetExam: 'Campus Placements & SDE Roles',
    status: 'published',
    avgRating: 4.95,
    reviewCount: 3820,
    enrollCount: 9410,
    features: [
      'Full-Stack MERN Architecture',
      'BullMQ Video Transcoding & HLS Streaming',
      'Cryptographic Signed Stream Tokens',
      'Auto-Issued PDF Verifiable Certificate'
    ],
    learningOutcomes: [
      'Architect enterprise Node.js microservices and REST APIs',
      'Build React 18 frontend with Tailwind CSS and responsive UI',
      'Implement real-time background task queues and media delivery',
      'Clear high-level & low-level design placement rounds'
    ],
    requirements: ['Basic understanding of programming', 'Laptop with Node.js installed']
  });

  // Course 4: Sankalp Pre-Foundation (School Boards)
  await Course.create({
    instructorId: instructor._id,
    title: 'Sankalp Pre-Foundation - Class 9th & 10th NTSE / Olympiad',
    slug: 'sankalp-pre-foundation-class-9-10',
    subtitle: 'Build strong fundamentals early for competitive exam dominance.',
    description: 'Comprehensive school board (CBSE/ICSE) preparation paired with Olympiad and NTSE training.',
    thumbnail: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
    price: 2499,
    discountPrice: 1299,
    category: 'Pre Foundation',
    level: 'Class 11',
    targetExam: 'CBSE & NTSE',
    status: 'published',
    avgRating: 4.8,
    reviewCount: 5200,
    enrollCount: 11200,
    features: ['Board Mock Tests', 'Interactive Quizzes', 'Handwritten Revision Notes'],
    learningOutcomes: ['Score 95%+ in Class 10 Boards', 'Foundation for JEE / NEET'],
    requirements: ['Enthusiastic middle school learner']
  });

  console.log('✅ Created 4 Authentic Chitkara Wallah Batches');

  // 3. Seed Sections & Lessons for Chitkara Super Coders
  const cseSec1 = await Section.create({
    courseId: cseCourse._id,
    title: 'Module 1: Large-Scale Backend & Layered Architecture',
    order: 0
  });

  const cseSec2 = await Section.create({
    courseId: cseCourse._id,
    title: 'Module 2: Secure Media Delivery & Video Transcoding Pipeline',
    order: 1
  });

  const cseSec3 = await Section.create({
    courseId: cseCourse._id,
    title: 'Module 3: Throttled Telemetry & Verifiable PDF Certificates',
    order: 2
  });

  // Lessons for Section 1
  const lesson1 = await Lesson.create({
    sectionId: cseSec1._id,
    courseId: cseCourse._id,
    title: '1.1 System Architecture & Layered Controllers Overview',
    type: 'video',
    durationSec: 1200, // 20 mins
    order: 0,
    isPreview: true, // Free Preview!
    content: 'Welcome to Chitkara Wallah! In this orientation lecture, we explore the core architecture of scalable LMS platforms, separating controllers, services, repositories, and queues.',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Lecture_2_-_Virtual_Machines_and_Containers_%282019%29.webm'
  });

  const lesson2 = await Lesson.create({
    sectionId: cseSec1._id,
    courseId: cseCourse._id,
    title: '1.2 Daily Practice Quiz (DPP 01) - Architecture & HTTP Contracts',
    type: 'quiz',
    durationSec: 600,
    order: 1,
    isPreview: false,
    quizQuestions: [
      {
        question: 'Why should heavy jobs like video transcoding run in a background worker instead of the HTTP request handler?',
        options: [
          'Because HTTP requests are synchronous and would time out, blocking the Node.js event loop',
          'Because background queues do not require memory',
          'Because HTTP cannot transmit video files',
          'Because database queries are not permitted in controllers'
        ],
        correctOptionIndex: 0,
        explanation: 'Transcoding is CPU-intensive and can take minutes. Running it synchronously in the HTTP request loop blocks other clients and leads to gateway timeout errors (504).'
      },
      {
        question: 'How do short-lived signed URLs protect video assets from unauthorized scraping?',
        options: [
          'They encrypt the client browser cache',
          'They contain an HMAC signature and an expiration timestamp (e.g. 5 minutes) verifiable only by the origin CDN',
          'They delete the file from S3 after playing once',
          'They require the user to enter their password on every video chunk'
        ],
        correctOptionIndex: 1,
        explanation: 'A short-lived signed URL includes an HMAC token that expires quickly, ensuring links shared with unenrolled users cannot be accessed after expiry.'
      },
      {
        question: 'What is the purpose of throttling watch progress updates (e.g., once every 12 seconds)?',
        options: [
          'To conserve client battery and reduce excessive write traffic on the database',
          'Because MongoDB cannot handle more than 10 writes per minute',
          'To prevent the video from playing too fast',
          'To enforce daily study limits'
        ],
        correctOptionIndex: 0,
        explanation: 'Throttling heartbeats to once every 10-15 seconds drastically reduces database write load while maintaining high precision for resume timestamps.'
      }
    ]
  });

  // Lessons for Section 2
  const lesson3 = await Lesson.create({
    sectionId: cseSec2._id,
    courseId: cseCourse._id,
    title: '2.1 Cryptographic Media Signing & Dynamic Watermarking',
    type: 'video',
    durationSec: 1500, // 25 mins
    order: 0,
    isPreview: false,
    content: 'Implementing HMAC-SHA256 signature verification and rendering randomized floating canvas watermarks on the client player.',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Lecture_6_Version_Control_%28git%29_%282020%29.webm'
  });

  const lesson4 = await Lesson.create({
    sectionId: cseSec2._id,
    courseId: cseCourse._id,
    title: '2.2 BullMQ & Redis Video Transcoding Pipeline in Action',
    type: 'video',
    durationSec: 1800, // 30 mins
    order: 1,
    isPreview: false,
    content: 'Deep dive into BullMQ queue events, worker child processes, multi-bitrate HLS chunking, and master.m3u8 manifest generation.',
    streamUrl: 'https://vjs.zencdn.net/v/oceans.mp4'
  });

  // Lessons for Section 3
  const lesson5 = await Lesson.create({
    sectionId: cseSec3._id,
    courseId: cseCourse._id,
    title: '3.1 Capstone Final Assessment (DPP 02) & PDF Certificate Claim',
    type: 'quiz',
    durationSec: 600,
    order: 0,
    isPreview: false,
    quizQuestions: [
      {
        question: 'What is HLS (HTTP Live Streaming) and why is adaptive bitrate crucial for mobile learners in Bharat?',
        options: [
          'It is a lossless audio format',
          'It slices video into small chunks and lets player switch bitrates (360p to 1080p) dynamically based on bandwidth',
          'It prevents videos from buffering on 2G networks',
          'It converts MP4 files into PDF documents'
        ],
        correctOptionIndex: 1,
        explanation: 'Adaptive bitrate allows smooth uninterrupted playback even during fluctuating cellular network speeds by automatically shifting resolution.'
      },
      {
        question: 'In a multi-role EdTech platform, how are instructor payouts calculated?',
        options: [
          'Gross student enrolment revenue minus platform commission (e.g. 20%) minus settled payouts',
          'Fixed monthly salary regardless of batch sales',
          'Total number of video minutes watched divided by student count',
          'Number of questions answered in DPP'
        ],
        correctOptionIndex: 0,
        explanation: 'Gross sales generated from course enrollments are split: platform takes a commission percentage and the remaining net share is disbursed to the instructor.'
      }
    ]
  });

  console.log('✅ Created Sections & Lessons with Quizzes & Video Streams');

  // 4. Seed Active Enrollment for Demo Student in Chitkara Super Coders
  const enrollment = await Enrollment.create({
    courseId: cseCourse._id,
    userId: student._id,
    paymentId: 'CW-PAY-DEMO-2026',
    amountPaid: cseCourse.discountPrice,
    enrolledAt: new Date(),
    progressPercent: 40,
    certificateIssued: false
  });

  // Seed Lesson Progress
  await LessonProgress.create({
    enrollmentId: enrollment._id,
    userId: student._id,
    courseId: cseCourse._id,
    lessonId: lesson1._id,
    watchedSeconds: 1200,
    lastPositionSec: 1200,
    isCompleted: true
  });

  await LessonProgress.create({
    enrollmentId: enrollment._id,
    userId: student._id,
    courseId: cseCourse._id,
    lessonId: lesson2._id,
    watchedSeconds: 600,
    lastPositionSec: 600,
    isCompleted: true
  });

  console.log('✅ Seeded Enrolled Batch for Student with 40% initial progress');
  console.log('\n🎉 Database Seeded Successfully!');
  console.log('---------------------------------------------------------');
  console.log('👑 Admin:       admin@edulearn.com      / Admin@123');
  console.log('👨‍🏫 Instructor:  instructor@edulearn.com / Instructor@123');
  console.log('👨‍🎓 Student:     student@edulearn.com    / Student@123');
  console.log('📱 Student OTP:  Phone 9877654335 (1-click PW OTP flow)');
  console.log('---------------------------------------------------------');

  if (autoClose) {
    await closeDB();
  }
};

if (process.argv[1] && process.argv[1].endsWith('seedData.ts')) {
  seedDatabase().catch((err) => {
    console.error('Seed script error:', err);
    process.exit(1);
  });
}
