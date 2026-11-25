import mongoose from 'mongoose';

const quizResponseSchema = new mongoose.Schema(
  {
    attemptId: { type: mongoose.Schema.Types.ObjectId, ref: 'QuizAttempt', required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
    topicName: { type: String, required: true },
    topicSlug: { type: String, required: true },
    selectedDisplayIndex: { type: Number, default: null },
    correctDisplayIndex: { type: Number, required: true },
    isCorrect: { type: Boolean, required: true },
    isUnanswered: { type: Boolean, required: true },
    markedForReview: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    collection: 'QuizResponses',
  }
);

quizResponseSchema.index({ attemptId: 1, questionId: 1 }, { unique: true });

export const QuizResponse = mongoose.model('QuizResponse', quizResponseSchema);
