import mongoose from 'mongoose';

const interviewQaSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const learningMaterialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    content: { type: String, required: true },
    realWorldExamples: [{ type: String }],
    keyTakeaways: [{ type: String }],
    youtubeVideo: {
      url: { type: String, default: '' },
      title: { type: String, default: '' },
      channel: { type: String, default: '' },
    },
    interviewQuestions: [interviewQaSchema],
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    estimatedMinutes: { type: Number, default: 10 },
    targetType: { type: String, enum: ['role', 'exam'], required: true, index: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true, index: true },
    topicSlug: { type: String, required: true, lowercase: true, index: true },
    topicName: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'LearningMaterials',
  }
);

export const LearningMaterial = mongoose.model('LearningMaterial', learningMaterialSchema);
