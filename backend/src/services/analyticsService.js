import { UserProgress } from '../models/UserProgress.js';
import { LearningMaterial } from '../models/LearningMaterial.js';
import { QuizAttempt } from '../models/QuizAttempt.js';

export function classifyTopicStatus(percentage) {
  if (percentage >= 75) return 'GREEN';
  if (percentage >= 50) return 'YELLOW';
  return 'RED';
}

export function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Generates actionable recommendations based on topic-wise quiz performance.
 */
export function buildRecommendations(topicBreakdown, targetName) {
  const recommendations = [];
  const weak = topicBreakdown.filter((t) => t.status === 'RED');
  const average = topicBreakdown.filter((t) => t.status === 'YELLOW');
  const strong = topicBreakdown.filter((t) => t.status === 'GREEN');

  if (weak.length > 0) {
    const weakNames = weak.map((w) => w.topicName).join(', ');
    recommendations.push(
      `Priority Focus: Your performance in ${weakNames} needs improvement. Review the beginner-friendly concept guides and attempt a Weak-Topic Recovery Quiz.`
    );
    for (const w of weak) {
      recommendations.push(
        `${w.topicName} (${w.percentage}%): Read the core concepts & real-world examples in Learning Resources, then solve targeted practice questions.`
      );
    }
  }

  if (average.length > 0) {
    const avgNames = average.map((a) => a.topicName).join(', ');
    recommendations.push(
      `Consolidate Average Topics (${avgNames}): Practice medium-difficulty questions and review interview Q&As to push these above 75%.`
    );
  }

  if (strong.length > 0 && weak.length === 0) {
    recommendations.push(
      `Great readiness in ${targetName}! Maintain your streak with Mock Interviews and mixed-difficulty practice quizzes.`
    );
  }

  return recommendations;
}

/**
 * Updates cumulative UserProgress after a quiz submission, learning completion, or interview practice.
 */
export async function updateUserProgressAfterQuiz(userId, attempt) {
  let progress = await UserProgress.findOne({ userId });
  if (!progress) {
    progress = new UserProgress({ userId });
  }

  const prevTotal = progress.totalQuizzesAttempted || 0;
  const newTotal = prevTotal + 1;
  const newAvg = Math.round(
    ((progress.averageScore || 0) * prevTotal + attempt.scorePercentage) / newTotal
  );

  progress.totalQuizzesAttempted = newTotal;
  progress.averageScore = newAvg;
  progress.highestScore = Math.max(progress.highestScore || 0, attempt.scorePercentage);
  progress.totalQuestionsSolved = (progress.totalQuestionsSolved || 0) + attempt.totalQuestions;

  // Update per-topic cumulative stats
  for (const tb of attempt.topicBreakdown) {
    const existing = progress.topicStats.find(
      (s) =>
        s.topicSlug === tb.topicSlug &&
        s.targetId.toString() === attempt.targetId.toString()
    );

    if (existing) {
      const wasWeak = existing.status === 'RED' || existing.wasWeakPreviously;
      existing.attemptsCount += 1;
      existing.questionsAnswered += tb.total;
      existing.questionsCorrect += tb.correct;
      existing.accuracyPercentage = Math.round(
        (existing.questionsCorrect / Math.max(1, existing.questionsAnswered)) * 100
      );
      existing.lastAccuracyPercentage = tb.percentage;
      existing.status = classifyTopicStatus(existing.accuracyPercentage);
      existing.wasWeakPreviously = wasWeak;
      existing.recovered = wasWeak && existing.status === 'GREEN';
      existing.updatedAt = new Date();
    } else {
      const status = classifyTopicStatus(tb.percentage);
      progress.topicStats.push({
        topicId: tb.topicId,
        topicName: tb.topicName,
        topicSlug: tb.topicSlug,
        targetType: attempt.targetType,
        targetId: attempt.targetId,
        targetName: attempt.targetName,
        attemptsCount: 1,
        questionsAnswered: tb.total,
        questionsCorrect: tb.correct,
        accuracyPercentage: tb.percentage,
        lastAccuracyPercentage: tb.percentage,
        status,
        wasWeakPreviously: status === 'RED',
        recovered: false,
        updatedAt: new Date(),
      });
    }
  }

  // Record daily activity
  const today = getTodayDateString();
  const dayEntry = progress.dailyActivity.find((d) => d.date === today);
  if (dayEntry) {
    dayEntry.quizzesCompleted += 1;
  } else {
    progress.dailyActivity.push({
      date: today,
      quizzesCompleted: 1,
      materialsCompleted: 0,
      interviewsPracticed: 0,
    });
  }

  // Keep last 60 days sorted
  progress.dailyActivity.sort((a, b) => a.date.localeCompare(b.date));
  if (progress.dailyActivity.length > 60) {
    progress.dailyActivity = progress.dailyActivity.slice(-60);
  }

  progress.currentStreakDays = computeStreak(progress.dailyActivity);
  await progress.save();
  return progress;
}

function computeStreak(dailyActivity) {
  if (!dailyActivity || dailyActivity.length === 0) return 0;
  const activeDates = new Set(
    dailyActivity
      .filter((d) => d.quizzesCompleted + d.materialsCompleted + d.interviewsPracticed > 0)
      .map((d) => d.date)
  );
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 60; i++) {
    const key = cursor.toISOString().slice(0, 10);
    if (activeDates.has(key)) {
      streak++;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    } else if (i === 0) {
      // Allow yesterday to still keep streak alive if user hasn't practiced today yet
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export async function recordActivityEvent(userId, field, itemId) {
  let progress = await UserProgress.findOne({ userId });
  if (!progress) {
    progress = new UserProgress({ userId });
  }

  if (field === 'materialsCompleted' && itemId) {
    const exists = progress.completedMaterialIds.some(
      (id) => id.toString() === itemId.toString()
    );
    if (!exists) {
      progress.completedMaterialIds.push(itemId);
    }
  }

  if (field === 'interviewsPracticed' && itemId) {
    const exists = progress.practicedInterviewIds.some(
      (id) => id.toString() === itemId.toString()
    );
    if (!exists) {
      progress.practicedInterviewIds.push(itemId);
    }
  }

  const today = getTodayDateString();
  const dayEntry = progress.dailyActivity.find((d) => d.date === today);
  if (dayEntry) {
    dayEntry[field] = (dayEntry[field] || 0) + 1;
  } else {
    progress.dailyActivity.push({
      date: today,
      quizzesCompleted: 0,
      materialsCompleted: field === 'materialsCompleted' ? 1 : 0,
      interviewsPracticed: field === 'interviewsPracticed' ? 1 : 0,
    });
  }

  progress.dailyActivity.sort((a, b) => a.date.localeCompare(b.date));
  progress.currentStreakDays = computeStreak(progress.dailyActivity);
  await progress.save();
  return progress;
}

export async function getRecommendedMaterialsForUser(user, progress) {
  const weakSlugs = (progress?.topicStats || [])
    .filter((t) => t.status === 'RED' || t.status === 'YELLOW')
    .sort((a, b) => a.accuracyPercentage - b.accuracyPercentage)
    .map((t) => t.topicSlug);

  const filter = { isActive: true };
  if (user.selectedCareerGoal?.targetId) {
    filter.targetId = user.selectedCareerGoal.targetId;
  }

  let materials = await LearningMaterial.find(filter).limit(12).lean();
  if (weakSlugs.length > 0) {
    materials.sort((a, b) => {
      const aWeak = weakSlugs.indexOf(a.topicSlug);
      const bWeak = weakSlugs.indexOf(b.topicSlug);
      const aRank = aWeak === -1 ? 999 : aWeak;
      const bRank = bWeak === -1 ? 999 : bWeak;
      return aRank - bRank;
    });
  }

  return materials.slice(0, 6);
}

export async function getRecentAttemptsForUser(userId, limit = 5) {
  return QuizAttempt.find({ userId, status: 'submitted' })
    .sort({ submittedAt: -1 })
    .limit(limit)
    .select(
      'targetType targetId targetName targetSlug mode scorePercentage correctCount incorrectCount unansweredCount totalQuestions timeTakenSeconds submittedAt topicBreakdown'
    )
    .lean();
}
