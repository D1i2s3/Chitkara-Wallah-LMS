import mongoose, { Document, Schema, Types } from 'mongoose';

export type LessonType = 'video' | 'quiz' | 'assignment' | 'notes';

export interface IQuizQuestion {
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation?: string;
}

export interface ILesson extends Document {
  sectionId: Types.ObjectId;
  courseId: Types.ObjectId;
  title: string;
  type: LessonType;
  videoKey?: string;
  streamUrl?: string;
  durationSec: number;
  order: number;
  isPreview: boolean;
  content?: string;
  notesPdfUrl?: string;
  quizQuestions?: IQuizQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

const QuizQuestionSchema = new Schema<IQuizQuestion>(
  {
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctOptionIndex: { type: Number, required: true },
    explanation: { type: String, default: '' }
  },
  { _id: false }
);

const LessonSchema = new Schema<ILesson>(
  {
    sectionId: { type: Schema.Types.ObjectId, ref: 'Section', required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['video', 'quiz', 'assignment', 'notes'],
      default: 'video'
    },
    videoKey: { type: String, default: '' },
    streamUrl: { type: String, default: '' },
    durationSec: { type: Number, default: 0 },
    order: { type: Number, required: true, default: 0 },
    isPreview: { type: Boolean, default: false },
    content: { type: String, default: '' },
    notesPdfUrl: { type: String, default: '' },
    quizQuestions: [QuizQuestionSchema]
  },
  { timestamps: true }
);

export const Lesson = mongoose.model<ILesson>('Lesson', LessonSchema);
