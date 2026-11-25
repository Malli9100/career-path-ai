import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    description: { type: String, default: '' },
    targetType: { type: String, enum: ['role', 'exam'], required: true, index: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'Subjects',
  }
);

subjectSchema.index({ targetType: 1, targetId: 1, slug: 1 }, { unique: true });

export const Subject = mongoose.model('Subject', subjectSchema);
