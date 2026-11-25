import mongoose from 'mongoose';

const distributionItemSchema = new mongoose.Schema(
  {
    topicSlug: { type: String, required: true },
    topicName: { type: String, required: true },
    count: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const roleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    category: { type: String, default: 'Software Job Role' },
    description: { type: String, required: true },
    icon: { type: String, default: 'Code2' },
    skills: [{ type: String }],
    quizDistribution: [distributionItemSchema],
    recommendedDurationMinutes: { type: Number, default: 15 },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: 'Roles',
  }
);

export const Role = mongoose.model('Role', roleSchema);
