import mongoose from 'mongoose';

const topicStatSchema = new mongoose.Schema(
  {
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
    topicName: { type: String, required: true },
    topicSlug: { type: String, required: true },
    targetType: { type: String, enum: ['role', 'exam'], required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
    targetName: { type: String, required: true },
    attemptsCount: { type: Number, default: 0 },
    questionsAnswered: { type: Number, default: 0 },
    questionsCorrect: { type: Number, default: 0 },
    accuracyPercentage: { type: Number, default: 0 },
    lastAccuracyPercentage: { type: Number, default: 0 },
    status: { type: String, enum: ['GREEN', 'YELLOW', 'RED'], default: 'YELLOW' },
    recovered: { type: Boolean, default: false },
    wasWeakPreviously: { type: Boolean, default: false },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const dailyActivitySchema = new mongoose.Schema(
  {
    date: { type: String, required: true }, // YYYY-MM-DD
    quizzesCompleted: { type: Number, default: 0 },
    materialsCompleted: { type: Number, default: 0 },
    interviewsPracticed: { type: Number, default: 0 },
  },
  { _id: false }
);

const userProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    totalQuizzesAttempted: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    highestScore: { type: Number, default: 0 },
    totalQuestionsSolved: { type: Number, default: 0 },
    completedMaterialIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'LearningMaterial' }],
    practicedInterviewIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MockInterview' }],
    topicStats: [topicStatSchema],
    dailyActivity: [dailyActivitySchema],
    currentStreakDays: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'UserProgress',
  }
);

export const UserProgress = mongoose.model('UserProgress', userProgressSchema);
