// Express Application Configuration & Middleware Setup
// Authored by Dishant Soni (Roll: 2410990222)
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import courseRoutes from './routes/course.routes.js';
import enrollmentRoutes from './routes/enrollment.routes.js';
import lessonRoutes from './routes/lesson.routes.js';
import progressRoutes from './routes/progress.routes.js';
import quizRoutes from './routes/quiz.routes.js';
import instructorRoutes from './routes/instructor.routes.js';
import adminRoutes from './routes/admin.routes.js';
import certificateRoutes from './routes/certificate.routes.js';
import assignmentRoutes from './routes/assignment.routes.js';
import aiRoutes from './routes/ai.routes.js';
import { getEnrolledCourseContent } from './controllers/enrollment.controller.js';
import { authenticate } from './middleware/auth.js';
import { verifyCourseEnrollment } from './middleware/enrollmentGuard.js';

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Range']
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Response time tracking header
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Powered-By', 'Chitkara Wallah LMS Engine');
  next();
});

// Health Check
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    platform: 'Chitkara Wallah LMS API',
    health: '/api/health'
  });
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    platform: 'Chitkara Wallah LMS',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enroll', enrollmentRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/learn/:courseId', authenticate, verifyCourseEnrollment, getEnrolledCourseContent);
app.use('/api/lessons', lessonRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/instructor', instructorRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/ai', aiRoutes);

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

export default app;
