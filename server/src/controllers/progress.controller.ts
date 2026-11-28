import { Request, Response } from 'express';
import { ProgressService } from '../services/progress.service.js';

export const updateProgress = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { courseId, lessonId, watchedSeconds, lastPositionSec, forceCompleted } = req.body;

    if (!courseId || !lessonId) {
      res.status(400).json({ success: false, message: 'Course ID and Lesson ID are required' });
      return;
    }

    const result = await ProgressService.updateProgress({
      userId: req.user.userId,
      courseId,
      lessonId,
      watchedSeconds: Number(watchedSeconds) || 0,
      lastPositionSec: Number(lastPositionSec) || 0,
      forceCompleted: Boolean(forceCompleted)
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to update progress', error: error.message });
  }
};
