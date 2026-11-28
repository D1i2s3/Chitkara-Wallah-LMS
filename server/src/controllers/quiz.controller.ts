import { Request, Response } from 'express';
import { Types } from 'mongoose';
import { Lesson } from '../models/Lesson.js';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { ProgressService } from '../services/progress.service.js';

export const attemptQuiz = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, message: 'Authentication required' });
      return;
    }

    const { id } = req.params; // lessonId
    const { answers } = req.body; // array of { questionIndex, selectedOption }

    if (!answers || !Array.isArray(answers)) {
      res.status(400).json({ success: false, message: 'Answers array is required' });
      return;
    }

    const lesson = await Lesson.findById(id);
    if (!lesson || lesson.type !== 'quiz') {
      res.status(404).json({ success: false, message: 'Quiz lesson not found' });
      return;
    }

    const questions = lesson.quizQuestions || [];
    if (questions.length === 0) {
      res.status(400).json({ success: false, message: 'No questions in this quiz' });
      return;
    }

    let correctCount = 0;
    const gradedAnswers = answers.map((ans: { questionIndex: number; selectedOption: number }) => {
      const q = questions[ans.questionIndex];
      const isCorrect = q ? q.correctOptionIndex === ans.selectedOption : false;
      if (isCorrect) correctCount++;
      return {
        questionIndex: ans.questionIndex,
        selectedOption: ans.selectedOption,
        isCorrect
      };
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= 60; // 60% passing mark

    // Count previous attempts
    const previousAttempts = await QuizAttempt.countDocuments({
      lessonId: lesson._id,
      userId: new Types.ObjectId(req.user.userId)
    });

    const quizAttempt = new QuizAttempt({
      lessonId: lesson._id,
      userId: new Types.ObjectId(req.user.userId),
      courseId: lesson.courseId,
      answers: gradedAnswers,
      score,
      passed,
      attemptNo: previousAttempts + 1,
      submittedAt: new Date()
    });

    await quizAttempt.save();

    // If passed, mark the lesson as completed!
    if (passed) {
      await ProgressService.updateProgress({
        userId: req.user.userId,
        courseId: lesson.courseId.toString(),
        lessonId: lesson._id.toString(),
        watchedSeconds: 1,
        lastPositionSec: 1,
        forceCompleted: true
      });
    }

    res.json({
      success: true,
      score,
      passed,
      attemptNo: quizAttempt.attemptNo,
      correctCount,
      totalQuestions: questions.length,
      feedback: passed
        ? '🎉 Congratulations! You cleared the Daily Practice Quiz.'
        : '❌ Passing score is 60%. Review the questions and try again.'
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Quiz grading failed', error: error.message });
  }
};
