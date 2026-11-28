import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ILessonProgress extends Document {
  enrollmentId: Types.ObjectId;
  userId: Types.ObjectId;
  lessonId: Types.ObjectId;
  courseId: Types.ObjectId;
  watchedSeconds: number;
  lastPositionSec: number;
  isCompleted: boolean;
  updatedAt: Date;
}

const LessonProgressSchema = new Schema<ILessonProgress>(
  {
    enrollmentId: { type: Schema.Types.ObjectId, ref: 'Enrollment', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    lessonId: { type: Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    watchedSeconds: { type: Number, default: 0 },
    lastPositionSec: { type: Number, default: 0 },
    isCompleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

// Compound Unique Index: Single record per enrollment and lesson
LessonProgressSchema.index({ enrollmentId: 1, lessonId: 1 }, { unique: true });

export const LessonProgress = mongoose.model<ILessonProgress>('LessonProgress', LessonProgressSchema);
