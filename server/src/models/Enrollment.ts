import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IEnrollment extends Document {
  courseId: Types.ObjectId;
  userId: Types.ObjectId;
  paymentId: string;
  amountPaid: number;
  enrolledAt: Date;
  progressPercent: number;
  completedAt?: Date | null;
  certificateIssued: boolean;
  certificateId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    paymentId: { type: String, required: true },
    amountPaid: { type: Number, required: true, default: 0 },
    enrolledAt: { type: Date, default: Date.now },
    progressPercent: { type: Number, default: 0 },
    completedAt: { type: Date, default: null },
    certificateIssued: { type: Boolean, default: false },
    certificateId: { type: String, default: null }
  },
  { timestamps: true }
);

// Compound Unique Index: Prevents duplicate enrolments
EnrollmentSchema.index({ courseId: 1, userId: 1 }, { unique: true });

export const Enrollment = mongoose.model<IEnrollment>('Enrollment', EnrollmentSchema);
