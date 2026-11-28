// Admin analytics, course moderation and user oversight
// Authored by Dishant Soni (Roll: 2410990222)
import { Request, Response } from 'express';
import { Course } from '../models/Course.js';
import { User } from '../models/User.js';
import { PayoutService } from '../services/payout.service.js';

export const getRevenueReport = async (req: Request, res: Response): Promise<void> => {
  try {
    const report = await PayoutService.getPlatformRevenueReport();
    res.json({
      success: true,
      report
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to generate revenue report', error: error.message });
  }
};

export const getPendingCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    const courses = await Course.find({ status: { $in: ['pending_review', 'draft'] } })
      .populate('instructorId', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      courses
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch pending courses', error: error.message });
  }
};

export const updateCourseStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'published' | 'rejected'

    if (!['published', 'rejected', 'draft'].includes(status)) {
      res.status(400).json({ success: false, message: 'Invalid status value' });
      return;
    }

    const course = await Course.findByIdAndUpdate(id, { status }, { new: true });
    if (!course) {
      res.status(404).json({ success: false, message: 'Course not found' });
      return;
    }

    res.json({
      success: true,
      message: `Course status successfully updated to ${status}`,
      course
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to update course status', error: error.message });
  }
};

export const disbursePayout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { instructorId, amount, paymentReference, notes } = req.body;

    if (!instructorId || !amount) {
      res.status(400).json({ success: false, message: 'Instructor ID and amount are required' });
      return;
    }

    const payout = await PayoutService.disbursePayout(instructorId, Number(amount), paymentReference, notes);

    res.status(201).json({
      success: true,
      message: 'Instructor payout successfully recorded and disbursed!',
      payout
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to disburse payout', error: error.message });
  }
};

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
    res.json({
      success: true,
      users
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Failed to fetch users', error: error.message });
  }
};
