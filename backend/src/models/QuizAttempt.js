import mongoose from 'mongoose';

const questionSnapshotSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
    topicName: { type: String, required: true },
    topicSlug: { type: String, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    // Maps displayed option index (0..3) to original option index (0..3)
    optionOrder: { type: [Number], required: true },
    // Stored server-side only; never returned while quiz is in_progress
    correctDisplayIndex: { type: Number, required: true, select: false },
  },
  { _id: false }
);

const topicBreakdownSchema = new mongoose.Schema(
  {
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
    topicName: { type: String, required: true },
    topicSlug: { type: String, required: true },
    total: { type: Number, required: true },
    correct: { type: Number, required: true },
    incorrect: { type: Number, required: true },
    unanswered: { type: Number, required: true },
    percentage: { type: Number, required: true },
    status: { type: String, enum: ['GREEN', 'YELLOW', 'RED'], required: true },
    aiExplanation: { type: String, default: '' },
    aiSource: { type: String, default: '' },
    recommendedYoutube: {
      url: { type: String, default: '' },
      title: { type: String, default: '' },
      channel: { type: String, default: '' },
    },
  },
  { _id: false }
);

const quizAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    targetType: { type: String, enum: ['role', 'exam'], required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    targetName: { type: String, required: true },
    targetSlug: { type: String, required: true },
    mode: {
      type: String,
      enum: ['standard', 'weak_topic_recovery'],
      default: 'standard',
    },
    focusTopicSlugs: [{ type: String }],
    status: {
      type: String,
      enum: ['in_progress', 'submitted'],
      default: 'in_progress',
      index: true,
    },
    totalQuestions: { type: Number, default: 10 },
    durationSeconds: { type: Number, default: 900 },
    timeTakenSeconds: { type: Number, default: 0 },
    questions: [questionSnapshotSchema],
    correctCount: { type: Number, default: 0 },
    incorrectCount: { type: Number, default: 0 },
    unansweredCount: { type: Number, default: 0 },
    scorePercentage: { type: Number, default: 0 },
    topicBreakdown: [topicBreakdownSchema],
    recommendations: [{ type: String }],
    startedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    collection: 'QuizAttempts',
  }
);

export const QuizAttempt = mongoose.model('QuizAttempt', quizAttemptSchema);
