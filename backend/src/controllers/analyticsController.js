import { UserProgress } from '../models/UserProgress.js';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { LearningMaterial } from '../models/LearningMaterial.js';
import {
  getRecommendedMaterialsForUser,
  getRecentAttemptsForUser,
} from '../services/analyticsService.js';
import { generateStudyPlanAdvice } from '../services/aiService.js';

export async function getStudentDashboard(req, res, next) {
  try {
    let progress = await UserProgress.findOne({ userId: req.user._id }).lean();
    if (!progress) {
      progress = (await UserProgress.create({ userId: req.user._id })).toObject();
    }

    const [recentAttempts, recommendedMaterials] = await Promise.all([
      getRecentAttemptsForUser(req.user._id, 5),
      getRecommendedMaterialsForUser(req.user, progress),
    ]);

    const topicStats = progress.topicStats || [];
    const strongTopics = topicStats
      .filter((t) => t.status === 'GREEN')
      .sort((a, b) => b.accuracyPercentage - a.accuracyPercentage);
    const averageTopics = topicStats
      .filter((t) => t.status === 'YELLOW')
      .sort((a, b) => b.accuracyPercentage - a.accuracyPercentage);
    const weakTopics = topicStats
      .filter((t) => t.status === 'RED')
      .sort((a, b) => a.accuracyPercentage - b.accuracyPercentage);

    const overallProgress =
      topicStats.length > 0
        ? Math.round(
            topicStats.reduce((sum, t) => sum + t.accuracyPercentage, 0) / topicStats.length
          )
        : progress.averageScore || 0;

    const studyAdvice = await generateStudyPlanAdvice({
      user: req.user,
      progress,
      weakTopics,
    });

    return res.json({
      user: req.user.toSafeJSON(),
      summary: {
        overallProgress,
        totalQuizzesAttempted: progress.totalQuizzesAttempted || 0,
        averageScore: progress.averageScore || 0,
        highestScore: progress.highestScore || 0,
        currentStreakDays: progress.currentStreakDays || 0,
        completedMaterialsCount: (progress.completedMaterialIds || []).length,
        practicedInterviewsCount: (progress.practicedInterviewIds || []).length,
      },
      strongTopics,
      averageTopics,
      weakTopics,
      recentAttempts,
      recommendedMaterials,
      dailyActivity: (progress.dailyActivity || []).slice(-14),
      studyAdvice,
    });
  } catch (err) {
    next(err);
  }
}

export async function getProgressAnalytics(req, res, next) {
  try {
    let progress = await UserProgress.findOne({ userId: req.user._id }).lean();
    if (!progress) {
      progress = (await UserProgress.create({ userId: req.user._id })).toObject();
    }

    const [attempts, totalMaterialsCount] = await Promise.all([
      QuizAttempt.find({ userId: req.user._id, status: 'submitted' })
        .sort({ submittedAt: 1 })
        .limit(30)
        .select('targetName scorePercentage submittedAt timeTakenSeconds mode topicBreakdown')
        .lean(),
      LearningMaterial.countDocuments(
        req.user.selectedCareerGoal?.targetId
          ? { targetId: req.user.selectedCareerGoal.targetId, isActive: true }
          : { isActive: true }
      ),
    ]);

    const scoreTrend = attempts.map((a, idx) => ({
      attemptNumber: idx + 1,
      date: new Date(a.submittedAt).toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
      }),
      score: a.scorePercentage,
      targetName: a.targetName,
      mode: a.mode,
    }));

    const topicStats = progress.topicStats || [];
    const recoveredTopics = topicStats.filter((t) => t.recovered);
    const weakTopics = topicStats.filter((t) => t.status === 'RED');
    const completedCount = (progress.completedMaterialIds || []).length;
    const learningCompletionPercentage =
      totalMaterialsCount > 0
        ? Math.min(100, Math.round((completedCount / totalMaterialsCount) * 100))
        : 0;

    return res.json({
      summary: {
        totalQuizzesAttempted: progress.totalQuizzesAttempted || 0,
        averageScore: progress.averageScore || 0,
        highestScore: progress.highestScore || 0,
        totalQuestionsSolved: progress.totalQuestionsSolved || 0,
        currentStreakDays: progress.currentStreakDays || 0,
        learningCompletionPercentage,
        completedMaterialsCount: completedCount,
        totalMaterialsCount,
        recoveredTopicsCount: recoveredTopics.length,
        weakTopicsCount: weakTopics.length,
      },
      scoreTrend,
      topicStats,
      recoveredTopics,
      weakTopics,
      dailyActivity: (progress.dailyActivity || []).slice(-30),
    });
  } catch (err) {
    next(err);
  }
}

export async function getWeakTopicRecovery(req, res, next) {
  try {
    const progress = await UserProgress.findOne({ userId: req.user._id }).lean();
    const topicStats = progress?.topicStats || [];
    const needsAttention = topicStats
      .filter((t) => t.status === 'RED' || t.status === 'YELLOW')
      .sort((a, b) => a.accuracyPercentage - b.accuracyPercentage);

    const slugs = needsAttention.map((t) => t.topicSlug);
    const materials = slugs.length
      ? await LearningMaterial.find({ topicSlug: { $in: slugs }, isActive: true }).lean()
      : [];

    const enriched = needsAttention.map((topic) => ({
      ...topic,
      materials: materials.filter(
        (m) =>
          m.topicSlug === topic.topicSlug &&
          m.targetId.toString() === topic.targetId.toString()
      ),
    }));

    return res.json({
      weakTopics: enriched,
    });
  } catch (err) {
    next(err);
  }
}
