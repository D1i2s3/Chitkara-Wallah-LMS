import { Request, Response } from 'express';
import { Types } from 'mongoose';
import { Enrollment } from '../models/Enrollment.js';
import { Course } from '../models/Course.js';
import { Section } from '../models/Section.js';
import { Lesson } from '../models/Lesson.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { QuizAttempt } from '../models/QuizAttempt.js';

export const createEnrollment = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { courseId, paymentId } = req.body;
    if (!courseId) {
      res.status(400).json({ success: false, message: 'Course ID is required' });
      return;
    }

    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404).json({ success: false, message: 'Course not found' });
      return;
    }

    // Idempotent check
    let enrollment = await Enrollment.findOne({
      courseId: new Types.ObjectId(courseId),
      userId: new Types.ObjectId(req.user.userId)
    });

    if (enrollment) {
      res.json({
        success: true,
        message: 'Already enrolled in this batch.',
        enrollment
      });
      return;
    }

    const amountPaid = course.discountPrice > 0 ? course.discountPrice : course.price;

    enrollment = new Enrollment({
      courseId: course._id,
      userId: new Types.ObjectId(req.user.userId),
      paymentId: paymentId || `CW-PAY-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      amountPaid,
      enrolledAt: new Date(),
      progressPercent: 0
    });

    await enrollment.save();

    // Increment enrollment count on course
    await Course.findByIdAndUpdate(courseId, { $inc: { enrollCount: 1 } });

    res.status(201).json({
      success: true,
      message: 'Successfully enrolled in batch!',
      enrollment
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Enrollment failed', error: error.message });
  }
};

export const getMyEnrollments = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const enrollments = await Enrollment.find({ userId: new Types.ObjectId(req.user.userId) })
      .populate('courseId')
      .sort({ enrolledAt: -1 });

    res.json({
      success: true,
      enrollments
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to retrieve enrollments', error: error.message });
  }
};

export const getEnrolledCourseContent = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { courseId } = req.params;

    const course = await Course.findById(courseId).populate('instructorId', 'name avatar');
    if (!course) {
      res.status(404).json({ success: false, message: 'Course not found' });
      return;
    }

    // Verify enrollment or instructor/admin privileges
    const isOwner = course.instructorId._id.toString() === req.user.userId;
    const isAdmin = req.user.role === 'admin';

    let enrollment = await Enrollment.findOne({
      courseId: new Types.ObjectId(courseId),
      userId: new Types.ObjectId(req.user.userId)
    });

    if (!enrollment && !isOwner && !isAdmin) {
      res.status(403).json({
        success: false,
        message: 'Access Denied: You must be enrolled to access this classroom content.'
      });
      return;
    }

    // If owner or admin viewing classroom, create an automatic zero-cost enrollment record for progress tracking
    if (!enrollment && (isOwner || isAdmin)) {
      enrollment = new Enrollment({
        courseId: course._id,
        userId: new Types.ObjectId(req.user.userId),
        paymentId: 'STAFF_PREVIEW',
        amountPaid: 0,
        enrolledAt: new Date(),
        progressPercent: 0
      });
      await enrollment.save();
    }

    const sections = await Section.find({ courseId: course._id }).sort({ order: 1 });
    const sectionIds = sections.map((s) => s._id);

    const lessons = await Lesson.find({ sectionId: { $in: sectionIds } }).sort({ order: 1 });

    // Fetch user progress for all lessons in this course
    const progressList = await LessonProgress.find({
      enrollmentId: enrollment?._id
    });

    // Fetch quiz attempts
    const quizAttempts = await QuizAttempt.find({
      userId: new Types.ObjectId(req.user.userId),
      courseId: course._id
    });

    // Map progress to lesson IDs
    const progressMap: Record<string, any> = {};
    progressList.forEach((p) => {
      progressMap[p.lessonId.toString()] = {
        isCompleted: p.isCompleted,
        lastPositionSec: p.lastPositionSec,
        watchedSeconds: p.watchedSeconds
      };
    });

    const attemptsMap: Record<string, any> = {};
    quizAttempts.forEach((q) => {
      attemptsMap[q.lessonId.toString()] = {
        score: q.score,
        passed: q.passed,
        attemptNo: q.attemptNo
      };
    });

    const curriculum = sections.map((section) => {
      const sectionLessons = lessons
        .filter((l) => l.sectionId.toString() === section._id.toString())
        .map((l) => {
          const lObj = l.toObject();
          const p = progressMap[l._id.toString()] || { isCompleted: false, lastPositionSec: 0, watchedSeconds: 0 };
          const q = attemptsMap[l._id.toString()] || null;
          return {
            ...lObj,
            progress: p,
            quizAttempt: q
          };
        });

      return {
        _id: section._id,
        title: section.title,
        order: section.order,
        lessons: sectionLessons
      };
    });

    res.json({
      success: true,
      course,
      enrollment,
      curriculum
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to load classroom content', error: error.message });
  }
};

// DELETE /api/enroll/:id - Cancel Enrollment / Drop Batch
export const cancelEnrollment = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const { id } = req.params;
    const enrollment = await Enrollment.findOne({
      _id: id,
      userId: req.user.userId
    });

    if (!enrollment) {
      res.status(404).json({ success: false, message: 'Enrollment record not found or not owned by user' });
      return;
    }

    const courseId = enrollment.courseId;
    await Enrollment.findByIdAndDelete(id);

    // Decrement course enrollCount
    await Course.findByIdAndUpdate(courseId, { $inc: { enrollCount: -1 } });

    res.json({
      success: true,
      message: 'Enrollment cancelled successfully!'
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to cancel enrollment', error: error.message });
  }
};
