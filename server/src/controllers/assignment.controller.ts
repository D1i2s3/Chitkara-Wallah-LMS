import { Request, Response } from 'express';
import { Types } from 'mongoose';
import { AssignmentSubmission } from '../models/AssignmentSubmission.js';
import { Lesson } from '../models/Lesson.js';
import { ProgressService } from '../services/progress.service.js';

export const submitAssignment = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { id } = req.params; // lessonId
    const { submissionText, attachmentUrl } = req.body;

    if (!submissionText) {
      res.status(400).json({ success: false, message: 'Submission notes or solution content is required' });
      return;
    }

    const lesson = await Lesson.findById(id);
    if (!lesson) {
      res.status(404).json({ success: false, message: 'Lesson not found' });
      return;
    }

    const submission = await AssignmentSubmission.findOneAndUpdate(
      {
        lessonId: new Types.ObjectId(id),
        userId: new Types.ObjectId(req.user.userId)
      },
      {
        courseId: lesson.courseId,
        submissionText,
        attachmentUrl: attachmentUrl || '',
        status: 'submitted',
        submittedAt: new Date()
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Auto-mark assignment lesson completed upon submission
    await ProgressService.updateProgress({
      userId: req.user.userId,
      courseId: lesson.courseId.toString(),
      lessonId: lesson._id.toString(),
      watchedSeconds: 1,
      lastPositionSec: 1,
      forceCompleted: true
    });

    res.status(201).json({
      success: true,
      message: 'Assignment submitted successfully! Lesson marked as completed.',
      submission
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to submit assignment', error: error.message });
  }
};

export const getMySubmission = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { id } = req.params; // lessonId
    const submission = await AssignmentSubmission.findOne({
      lessonId: new Types.ObjectId(id),
      userId: new Types.ObjectId(req.user.userId)
    });

    res.json({
      success: true,
      submission
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch submission', error: error.message });
  }
};

export const gradeSubmission = async (req: Request, res: Response): Promise<void> => {
  try {
    const { submissionId } = req.params;
    const { grade, feedback } = req.body;

    const submission = await AssignmentSubmission.findByIdAndUpdate(
      submissionId,
      {
        grade: Number(grade),
        feedback: feedback || 'Well done!',
        status: 'reviewed',
        reviewedAt: new Date()
      },
      { new: true }
    );

    if (!submission) {
      res.status(404).json({ success: false, message: 'Submission not found' });
      return;
    }

    res.json({
      success: true,
      message: 'Assignment graded successfully!',
      submission
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Grading failed', error: error.message });
  }
};
