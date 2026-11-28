import { Types } from 'mongoose';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Payout } from '../models/Payout.js';
import { User } from '../models/User.js';

export class PayoutService {
  private static platformFeePct = parseInt(process.env.PLATFORM_FEE_PERCENTAGE || '20', 10);

  /**
   * Retrieves an instructor's financial dashboard: gross sales, platform fee, net earnings, and payout logs.
   */
  public static async getInstructorFinancials(instructorId: string) {
    const courses = await Course.find({ instructorId: new Types.ObjectId(instructorId) });
    const courseIds = courses.map((c) => c._id);

    const enrollments = await Enrollment.find({ courseId: { $in: courseIds } });

    const grossSales = enrollments.reduce((acc, curr) => acc + (curr.amountPaid || 0), 0);
    const platformCut = Math.round((grossSales * this.platformFeePct) / 100);
    const totalEarned = grossSales - platformCut;

    const settledPayouts = await Payout.find({
      instructorId: new Types.ObjectId(instructorId),
      status: 'processed'
    });

    const totalPaidOut = settledPayouts.reduce((acc, curr) => acc + curr.payoutAmount, 0);
    const pendingBalance = Math.max(0, totalEarned - totalPaidOut);

    const allPayouts = await Payout.find({ instructorId: new Types.ObjectId(instructorId) }).sort({ createdAt: -1 });

    return {
      grossSales,
      platformCut,
      totalEarned,
      totalPaidOut,
      pendingBalance,
      totalEnrollments: enrollments.length,
      coursesCount: courses.length,
      payoutHistory: allPayouts
    };
  }

  /**
   * Disburses or records a payout for an instructor (Admin action).
   */
  public static async disbursePayout(instructorId: string, amount: number, paymentRef: string, notes?: string) {
    const instructor = await User.findById(instructorId);
    if (!instructor) {
      throw new Error('Instructor not found');
    }

    const payout = new Payout({
      instructorId: new Types.ObjectId(instructorId),
      grossSales: Math.round(amount / (1 - this.platformFeePct / 100)),
      platformCut: Math.round(amount * (this.platformFeePct / (100 - this.platformFeePct))),
      payoutAmount: amount,
      status: 'processed',
      settledAt: new Date(),
      paymentReference: paymentRef || `CW-TXN-${Date.now()}`,
      notes: notes || `Direct bank / UPI settlement to ${instructor.name}`
    });

    await payout.save();
    return payout;
  }

  /**
   * Generates platform-wide financial revenue analytics for Admin.
   */
  public static async getPlatformRevenueReport() {
    const totalEnrollments = await Enrollment.countDocuments();
    const enrollments = await Enrollment.find().populate('courseId', 'title category price');

    let totalGmv = 0;
    const categoryStats: Record<string, { enrollments: number; revenue: number }> = {};

    enrollments.forEach((e: any) => {
      const amt = e.amountPaid || 0;
      totalGmv += amt;

      const cat = e.courseId?.category || 'General';
      if (!categoryStats[cat]) {
        categoryStats[cat] = { enrollments: 0, revenue: 0 };
      }
      categoryStats[cat].enrollments += 1;
      categoryStats[cat].revenue += amt;
    });

    const platformNetRevenue = Math.round((totalGmv * this.platformFeePct) / 100);
    const instructorTotalShare = totalGmv - platformNetRevenue;

    const payouts = await Payout.find({ status: 'processed' });
    const totalDisbursed = payouts.reduce((acc, curr) => acc + curr.payoutAmount, 0);

    return {
      totalGmv,
      platformNetRevenue,
      instructorTotalShare,
      totalDisbursed,
      outstandingPayouts: Math.max(0, instructorTotalShare - totalDisbursed),
      totalEnrollments,
      categoryStats
    };
  }
}
