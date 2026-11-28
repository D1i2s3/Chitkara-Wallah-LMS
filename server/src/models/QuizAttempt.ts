import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IQuizAttemptAnswer {
  questionIndex: number;
  selectedOption: number;
  isCorrect: boolean;
}

export interface IQuizAttempt extends Document {
  lessonId: Types.ObjectId;
  userId: Types.ObjectId;
  courseId: Types.ObjectId;
  answers: IQuizAttemptAnswer[];
  score: number; // percentage (0-100)
  passed: boolean;
  attemptNo: number;
  submittedAt: Date;
}

const QuizAttemptAnswerSchema = new Schema<IQuizAttemptAnswer>(
  {
    questionIndex: { type: Number, required: true },
    selectedOption: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true }
  },
  { _id: false }
);

const QuizAttemptSchema = new Schema<IQuizAttempt>(
  {
    lessonId: { type: Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    answers: [QuizAttemptAnswerSchema],
    score: { type: Number, required: true },
    passed: { type: Boolean, required: true },
    attemptNo: { type: Number, required: true, default: 1 },
    submittedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const QuizAttempt = mongoose.model<IQuizAttempt>('QuizAttempt', QuizAttemptSchema);
