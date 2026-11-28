import { Request, Response, NextFunction } from 'express';
import { Enrollment } from '../models/Enrollment.js';
import { Course } from '../models/Course.js';
import { Lesson } from '../models/Lesson.js';

export const verifyCourseEnrollment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required.' });
      return;
    }

    const courseId = req.params.courseId || req.body.courseId || req.query.courseId;
    if (!courseId) {
      res.status(400).json({ success: false, message: 'Course ID is required.' });
      return;
    }

    // Admins have universal platform access
    if (req.user.role === 'admin') {
      next();
      return;
    }

    // Check if user is the course instructor
    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404).json({ success: false, message: 'Course not found.' });
      return;
    }

    if (course.instructorId.toString() === req.user.userId) {
      next();
      return;
    }

    // Verify active student enrollment
    const enrollment = await Enrollment.findOne({ courseId, userId: req.user.userId });
    if (!enrollment) {
      res.status(403).json({
        success: false,
        message: 'Access Denied: You must be enrolled in this batch to access its learning content.'
      });
      return;
    }

    next();
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Enrolment verification error', error: error.message });
  }
};

/**
 * Check if a student has an active enrollment record for a specific course.
 * Authored by Nishi Dhiman (Roll: 2410991293)
 */
export const isStudentEnrolled = async (userId: string, courseId: string): Promise<boolean> => {
  try {
    const record = await Enrollment.findOne({ userId, courseId });
    return !!record;
  } catch {
    return false;
  }
};


export const verifyLessonAccess = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required.' });
      return;
    }

    const lessonId = req.params.id || req.params.lessonId || req.body.lessonId;
    if (!lessonId) {
      res.status(400).json({ success: false, message: 'Lesson ID is required.' });
      return;
    }

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      res.status(404).json({ success: false, message: 'Lesson not found.' });
      return;
    }

    // Free preview lessons are publicly viewable by logged-in students
    if (lesson.isPreview) {
      next();
      return;
    }

    // Admins bypass
    if (req.user.role === 'admin') {
      next();
      return;
    }

    // Course instructor bypass
    const course = await Course.findById(lesson.courseId);
    if (course && course.instructorId.toString() === req.user.userId) {
      next();
      return;
    }

    // Verify student enrollment
    const enrollment = await Enrollment.findOne({ courseId: lesson.courseId, userId: req.user.userId });
    if (!enrollment) {
      res.status(403).json({
        success: false,
        message: 'Access Denied: You are not enrolled in this batch. Please enroll to watch this lesson.'
      });
      return;
    }

    next();
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Lesson access verification error', error: error.message });
  }
};
