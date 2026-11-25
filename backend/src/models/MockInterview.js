import mongoose from 'mongoose';

const mockInterviewSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    roundType: {
      type: String,
      enum: ['Technical', 'HR', 'System & Problem Solving', 'Personality Test'],
      default: 'Technical',
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    targetType: { type: String, enum: ['role', 'exam'], required: true, index: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    targetName: { type: String, required: true },
    question: { type: String, required: true },
    sampleAnswer: { type: String, required: true },
    keyPoints: [{ type: String }],
    tips: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'MockInterviews',
  }
);

export const MockInterview = mongoose.model('MockInterview', mockInterviewSchema);
