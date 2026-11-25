import { z } from 'zod';
import { LearningMaterial } from '../models/LearningMaterial.js';
import { UserProgress } from '../models/UserProgress.js';
import { recordActivityEvent } from '../services/analyticsService.js';
import { generateWeakTopicExplanation } from '../services/aiService.js';

export const aiExplainSchema = z.object({
  topicName: z.string().min(1),
  targetName: z.string().min(1),
  topicSlug: z.string().optional(),
  accuracyPercentage: z.number().min(0).max(100).optional().default(40),
});

export async function listLearningMaterials(req, res, next) {
  try {
    const { targetType, targetId, topicSlug, difficulty } = req.query;
    const filter = { isActive: true };

    if (targetType) filter.targetType = targetType;
    if (targetId) filter.targetId = targetId;
    if (topicSlug) filter.topicSlug = topicSlug.toLowerCase();
    if (difficulty) filter.difficulty = difficulty;

    const [materials, progress] = await Promise.all([
      LearningMaterial.find(filter).sort({ createdAt: 1 }).lean(),
      UserProgress.findOne({ userId: req.user._id }).lean(),
    ]);

    const completedSet = new Set(
      (progress?.completedMaterialIds || []).map((id) => id.toString())
    );
    const topicStatusMap = new Map(
      (progress?.topicStats || []).map((ts) => [
        `${ts.targetId.toString()}:${ts.topicSlug}`,
        ts,
      ])
    );

    const enriched = materials.map((m) => {
      const stat = topicStatusMap.get(`${m.targetId.toString()}:${m.topicSlug}`);
      return {
        ...m,
        isCompleted: completedSet.has(m._id.toString()),
        topicStatus: stat?.status || null,
        topicAccuracy: stat?.accuracyPercentage ?? null,
      };
    });

    // Prioritize weak topics at the top
    enriched.sort((a, b) => {
      const rank = { RED: 0, YELLOW: 1, GREEN: 2 };
      const ra = a.topicStatus ? rank[a.topicStatus] : 3;
      const rb = b.topicStatus ? rank[b.topicStatus] : 3;
      return ra - rb;
    });

    return res.json({ materials: enriched });
  } catch (err) {
    next(err);
  }
}

export async function getLearningMaterial(req, res, next) {
  try {
    const material = await LearningMaterial.findById(req.params.id).lean();
    if (!material || !material.isActive) {
      return res.status(404).json({ message: 'Learning material not found.' });
    }
    return res.json({ material });
  } catch (err) {
    next(err);
  }
}

export async function markMaterialCompleted(req, res, next) {
  try {
    const material = await LearningMaterial.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ message: 'Learning material not found.' });
    }
    const progress = await recordActivityEvent(
      req.user._id,
      'materialsCompleted',
      material._id
    );
    return res.json({
      message: `Marked "${material.title}" as completed.`,
      completedMaterialsCount: progress.completedMaterialIds.length,
    });
  } catch (err) {
    next(err);
  }
}

export async function explainConceptWithAI(req, res, next) {
  try {
    const { topicName, targetName, topicSlug, accuracyPercentage } = req.validatedBody;
    const material = topicSlug
      ? await LearningMaterial.findOne({ topicSlug: topicSlug.toLowerCase(), isActive: true }).lean()
      : null;

    const result = await generateWeakTopicExplanation({
      topicName,
      targetName,
      educationLevel: req.user.educationLevel,
      accuracyPercentage,
      material,
    });

    return res.json(result);
  } catch (err) {
    next(err);
  }
}
