import mongoose, { Document, Schema, Types } from 'mongoose';

export type SubmissionStatus = 'submitted' | 'reviewed';

export interface IAssignmentSubmission extends Document {
  lessonId: Types.ObjectId;
  userId: Types.ObjectId;
  courseId: Types.ObjectId;
  submissionText: string;
  attachmentUrl?: string;
  grade?: number; // 0 to 100
  feedback?: string;
  status: SubmissionStatus;
  submittedAt: Date;
  reviewedAt?: Date | null;
}

const AssignmentSubmissionSchema = new Schema<IAssignmentSubmission>(
  {
    lessonId: { type: Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    submissionText: { type: String, required: true },
    attachmentUrl: { type: String, default: '' },
    grade: { type: Number, default: null },
    feedback: { type: String, default: '' },
    status: {
      type: String,
      enum: ['submitted', 'reviewed'],
      default: 'submitted'
    },
    submittedAt: { type: Date, default: Date.now },
    reviewedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

AssignmentSubmissionSchema.index({ lessonId: 1, userId: 1 }, { unique: true });

export const AssignmentSubmission = mongoose.model<IAssignmentSubmission>(
  'AssignmentSubmission',
  AssignmentSubmissionSchema
);
