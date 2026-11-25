import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    description: { type: String, default: '' },
    targetType: { type: String, enum: ['role', 'exam'], required: true, index: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true, index: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'Topics',
  }
);

topicSchema.index({ targetType: 1, targetId: 1, slug: 1 }, { unique: true });

export const Topic = mongoose.model('Topic', topicSchema);
