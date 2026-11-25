import { Role } from '../models/Role.js';
import { Examination } from '../models/Examination.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { shuffleArray } from '../utils/shuffle.js';
import { AppError } from '../middleware/errorHandler.js';

const QUIZ_SIZE = 10;

/**
 * Selects a balanced difficulty subset (targeting ~40% easy, ~40% medium, ~20% hard)
 * while avoiding recently seen question IDs whenever possible.
 */
function pickQuestionsFromPool(pool, count, recentlySeenIds) {
  const fresh = pool.filter((q) => !recentlySeenIds.has(q._id.toString()));
  const seen = pool.filter((q) => recentlySeenIds.has(q._id.toString()));

  // Prioritize fresh questions first, then fallback to seen if bank is smaller
  const orderedCandidates = [];

  for (const bucket of [fresh, seen]) {
    const byDiff = {
      easy: shuffleArray(bucket.filter((q) => q.difficulty === 'easy')),
      medium: shuffleArray(bucket.filter((q) => q.difficulty === 'medium')),
      hard: shuffleArray(bucket.filter((q) => q.difficulty === 'hard')),
    };

    // Interleave easy -> medium -> hard -> medium -> easy for natural difficulty balance
    const pattern = ['easy', 'medium', 'hard', 'medium', 'easy'];
    let idx = 0;
    while (
      byDiff.easy.length > 0 ||
      byDiff.medium.length > 0 ||
      byDiff.hard.length > 0
    ) {
      const diff = pattern[idx % pattern.length];
      idx++;
      if (byDiff[diff].length > 0) {
        orderedCandidates.push(byDiff[diff].shift());
      } else {
        for (const fallbackDiff of ['medium', 'easy', 'hard']) {
          if (byDiff[fallbackDiff].length > 0) {
            orderedCandidates.push(byDiff[fallbackDiff].shift());
            break;
          }
        }
      }
    }
  }

  return orderedCandidates.slice(0, count);
}

/**
 * Generates a randomized 10-question quiz tailored to a specific role or examination
 * (or focused on weak topics in weak_topic_recovery mode).
 */
export async function generateQuizAttempt({
  userId,
  targetType,
  targetId,
  mode = 'standard',
  focusTopicSlugs = [],
}) {
  const TargetModel = targetType === 'role' ? Role : Examination;
  const target = await TargetModel.findById(targetId);
  if (!target || !target.isActive) {
    throw new AppError('Selected career role or examination was not found.', 404);
  }

  const allTopics = await Topic.find({ targetType, targetId }).lean();
  const topicBySlug = new Map(allTopics.map((t) => [t.slug, t]));

  const allQuestions = await Question.find({
    targetType,
    targetId,
    isActive: true,
  })
    .select('+correctOptionIndex')
    .lean();

  if (allQuestions.length < QUIZ_SIZE) {
    throw new AppError(
      `Not enough questions available for ${target.name} (need at least ${QUIZ_SIZE}).`,
      400
    );
  }

  // Look at last 3 submitted/in-progress attempts for this user & target to minimize repeats
  const recentAttempts = await QuizAttempt.find({
    userId,
    targetType,
    targetId,
  })
    .sort({ createdAt: -1 })
    .limit(3)
    .select('questions.questionId')
    .lean();

  const recentlySeenIds = new Set();
  for (const att of recentAttempts) {
    for (const q of att.questions || []) {
      recentlySeenIds.add(q.questionId.toString());
    }
  }

  const selectedQuestions = [];
  const selectedIds = new Set();

  const addPicked = (picked) => {
    for (const q of picked) {
      const idStr = q._id.toString();
      if (!selectedIds.has(idStr) && selectedQuestions.length < QUIZ_SIZE) {
        selectedIds.add(idStr);
        selectedQuestions.push(q);
      }
    }
  };

  if (mode === 'weak_topic_recovery' && focusTopicSlugs.length > 0) {
    // Allocate ~70% to focus weak topics and fill remainder from target's pool
    const weakTargetCount = Math.min(8, QUIZ_SIZE);
    const perTopic = Math.max(1, Math.floor(weakTargetCount / focusTopicSlugs.length));

    for (const slug of focusTopicSlugs) {
      if (selectedQuestions.length >= weakTargetCount) break;
      const topicPool = allQuestions.filter(
        (q) => q.topicSlug === slug && !selectedIds.has(q._id.toString())
      );
      addPicked(pickQuestionsFromPool(topicPool, perTopic, recentlySeenIds));
    }

    // Fill any remaining weak slots across all focusTopicSlugs combined
    if (selectedQuestions.length < weakTargetCount) {
      const combinedWeakPool = allQuestions.filter(
        (q) => focusTopicSlugs.includes(q.topicSlug) && !selectedIds.has(q._id.toString())
      );
      addPicked(
        pickQuestionsFromPool(
          combinedWeakPool,
          weakTargetCount - selectedQuestions.length,
          recentlySeenIds
        )
      );
    }
  } else if (Array.isArray(target.quizDistribution) && target.quizDistribution.length > 0) {
    // Follow configured topic distribution for this role/exam
    const shuffledDist = shuffleArray(target.quizDistribution);
    for (const distItem of shuffledDist) {
      if (selectedQuestions.length >= QUIZ_SIZE) break;
      const topicPool = allQuestions.filter(
        (q) => q.topicSlug === distItem.topicSlug && !selectedIds.has(q._id.toString())
      );
      const needed = Math.min(distItem.count, QUIZ_SIZE - selectedQuestions.length);
      addPicked(pickQuestionsFromPool(topicPool, needed, recentlySeenIds));
    }
  }

  // Top up to exactly 10 questions if any configured topic had fewer than requested
  if (selectedQuestions.length < QUIZ_SIZE) {
    const remainingPool = allQuestions.filter((q) => !selectedIds.has(q._id.toString()));
    addPicked(
      pickQuestionsFromPool(
        remainingPool,
        QUIZ_SIZE - selectedQuestions.length,
        recentlySeenIds
      )
    );
  }

  // Shuffle final 10-question sequence so topics aren't grouped predictably
  const randomizedOrder = shuffleArray(selectedQuestions);

  // Randomize 4 answer options per question & map correct index server-side
  const snapshots = [];
  const clientQuestions = [];

  randomizedOrder.forEach((q, idx) => {
    const optionOrder = shuffleArray([0, 1, 2, 3]);
    const shuffledOptions = optionOrder.map((origIdx) => q.options[origIdx]);
    const correctDisplayIndex = optionOrder.indexOf(q.correctOptionIndex);
    const topicObj = topicBySlug.get(q.topicSlug);

    snapshots.push({
      questionId: q._id,
      topicId: q.topicId,
      topicName: topicObj?.name || q.topicSlug,
      topicSlug: q.topicSlug,
      difficulty: q.difficulty,
      optionOrder,
      correctDisplayIndex,
    });

    clientQuestions.push({
      index: idx,
      questionId: q._id,
      prompt: q.prompt,
      options: shuffledOptions,
      topicName: topicObj?.name || q.topicSlug,
      topicSlug: q.topicSlug,
      difficulty: q.difficulty,
    });
  });

  const durationMinutes = target.recommendedDurationMinutes || 15;
  const attempt = await QuizAttempt.create({
    userId,
    targetType,
    targetId,
    targetName: target.name,
    targetSlug: target.slug,
    mode,
    focusTopicSlugs,
    status: 'in_progress',
    totalQuestions: QUIZ_SIZE,
    durationSeconds: durationMinutes * 60,
    questions: snapshots,
    startedAt: new Date(),
  });

  return {
    attemptId: attempt._id,
    targetType,
    targetId,
    targetName: target.name,
    targetSlug: target.slug,
    mode,
    totalQuestions: QUIZ_SIZE,
    durationSeconds: attempt.durationSeconds,
    startedAt: attempt.startedAt,
    questions: clientQuestions,
  };
}
