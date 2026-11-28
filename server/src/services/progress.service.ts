import { Types } from 'mongoose';
import { Enrollment } from '../models/Enrollment.js';
import { LessonProgress } from '../models/LessonProgress.js';
import { Lesson } from '../models/Lesson.js';

export class ProgressService {
  /**
   * Upserts watch position, updates completion status, and recalculates total course progress.
   */
  public static async updateProgress(params: {
    userId: string;
    courseId: string;
    lessonId: string;
    watchedSeconds: number;
    lastPositionSec: number;
    forceCompleted?: boolean;
  }) {
    const { userId, courseId, lessonId, watchedSeconds, lastPositionSec, forceCompleted } = params;

    const enrollment = await Enrollment.findOne({
      courseId: new Types.ObjectId(courseId),
      userId: new Types.ObjectId(userId)
    });

    if (!enrollment) {
      throw new Error('Enrollment not found for user');
    }

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    // Auto-mark completed if watched >= 85% of duration or explicitly requested
    const completionThreshold = lesson.durationSec > 0 ? lesson.durationSec * 0.85 : 0;
    const isCompleted = forceCompleted || (completionThreshold > 0 && watchedSeconds >= completionThreshold);

    // Upsert LessonProgress
    const progressDoc = await LessonProgress.findOneAndUpdate(
      {
        enrollmentId: enrollment._id,
        lessonId: new Types.ObjectId(lessonId)
      },
      {
        $set: {
          userId: new Types.ObjectId(userId),
          courseId: new Types.ObjectId(courseId),
          lastPositionSec,
          updatedAt: new Date()
        },
        $max: {
          watchedSeconds,
          isCompleted: isCompleted ? true : false
        }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Recalculate total course progress
    const totalLessonsCount = await Lesson.countDocuments({ courseId: new Types.ObjectId(courseId) });

    if (totalLessonsCount > 0) {
      const completedLessonsCount = await LessonProgress.countDocuments({
        enrollmentId: enrollment._id,
        isCompleted: true
      });

      const progressPercent = Math.min(100, Math.round((completedLessonsCount / totalLessonsCount) * 100));
      enrollment.progressPercent = progressPercent;

      if (progressPercent === 100 && !enrollment.certificateIssued) {
        enrollment.completedAt = new Date();
        enrollment.certificateIssued = true;
        enrollment.certificateId = `CW-CERT-${enrollment._id.toString().toUpperCase().slice(-8)}`;
      }

      await enrollment.save();
    }

    return {
      progress: progressDoc,
      courseProgressPercent: enrollment.progressPercent,
      isCompleted: progressDoc.isCompleted,
      certificateIssued: enrollment.certificateIssued,
      certificateId: enrollment.certificateId
    };
  }
}
