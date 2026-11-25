import mongoose from 'mongoose';

const distributionItemSchema = new mongoose.Schema(
  {
    topicSlug: { type: String, required: true },
    topicName: { type: String, required: true },
    count: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const examinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    category: { type: String, default: 'Government Exam' },
    description: { type: String, required: true },
    icon: { type: String, default: 'Landmark' },
    eligibility: { type: String, default: 'Graduates & Final Year Students' },
    quizDistribution: [distributionItemSchema],
    recommendedDurationMinutes: { type: Number, default: 15 },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'Examinations',
  }
);

export const Examination = mongoose.model('Examination', examinationSchema);
