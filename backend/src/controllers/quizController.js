import { z } from 'zod';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { QuizResponse } from '../models/QuizResponse.js';
import { Question } from '../models/Question.js';
import { LearningMaterial } from '../models/LearningMaterial.js';
import { generateQuizAttempt } from '../services/quizGenerator.js';
import {
  classifyTopicStatus,
  buildRecommendations,
  updateUserProgressAfterQuiz,
} from '../services/analyticsService.js';
import { generateWeakTopicExplanation } from '../services/aiService.js';
import { TOPIC_YOUTUBE_RESOURCES } from '../seed/seedContent.js';

export const generateQuizSchema = z.object({
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
  mode: z.enum(['standard', 'weak_topic_recovery']).optional().default('standard'),
  focusTopicSlugs: z.array(z.string()).optional().default([]),
});

export const submitQuizSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        selectedDisplayIndex: z.number().int().min(0).max(3).nullable(),
        markedForReview: z.boolean().optional().default(false),
      })
    )
    .optional()
    .default([]),
  timeTakenSeconds: z.number().int().min(0).max(7200).optional().default(0),
});

export async function startQuiz(req, res, next) {
  try {
    const { targetType, targetId, mode, focusTopicSlugs } = req.validatedBody;
    const quizData = await generateQuizAttempt({
      userId: req.user._id,
      targetType,
      targetId,
      mode,
      focusTopicSlugs,
    });

    return res.status(201).json(quizData);
  } catch (err) {
    next(err);
  }
}

export async function getQuizAttempt(req, res, next) {
  try {
    const { attemptId } = req.params;
    const attempt = await QuizAttempt.findOne({
      _id: attemptId,
      userId: req.user._id,
    }).lean();

    if (!attempt) {
      return res.status(404).json({ message: 'Quiz attempt not found.' });
    }

    const questionIds = attempt.questions.map((q) => q.questionId);
    const questionDocs = await Question.find({ _id: { $in: questionIds } })
      .select(attempt.status === 'submitted' ? '+explanation' : '-correctOptionIndex')
      .lean();
    const qMap = new Map(questionDocs.map((q) => [q._id.toString(), q]));

    if (attempt.status === 'in_progress') {
      const clientQuestions = attempt.questions.map((snap, idx) => {
        const qDoc = qMap.get(snap.questionId.toString());
        const shuffledOptions = snap.optionOrder.map((origIdx) => qDoc.options[origIdx]);
        return {
          index: idx,
          questionId: snap.questionId,
          prompt: qDoc.prompt,
          options: shuffledOptions,
          topicName: snap.topicName,
          topicSlug: snap.topicSlug,
          difficulty: snap.difficulty,
        };
      });

      return res.json({
        attemptId: attempt._id,
        status: attempt.status,
        targetType: attempt.targetType,
        targetId: attempt.targetId,
        targetName: attempt.targetName,
        targetSlug: attempt.targetSlug,
        mode: attempt.mode,
        totalQuestions: attempt.totalQuestions,
        durationSeconds: attempt.durationSeconds,
        startedAt: attempt.startedAt,
        questions: clientQuestions,
      });
    }

    // Submitted attempt: return full performance report + question-by-question review + recovery materials
    const responses = await QuizResponse.find({ attemptId: attempt._id }).lean();
    const respMap = new Map(responses.map((r) => [r.questionId.toString(), r]));

    const weakSlugs = attempt.topicBreakdown
      .filter((t) => t.status === 'RED' || t.status === 'YELLOW')
      .map((t) => t.topicSlug);

    const recoveryMaterials = weakSlugs.length
      ? await LearningMaterial.find({
          targetType: attempt.targetType,
          targetId: attempt.targetId,
          topicSlug: { $in: weakSlugs },
          isActive: true,
        }).lean()
      : [];

    const detailedQuestions = attempt.questions.map((snap, idx) => {
      const qDoc = qMap.get(snap.questionId.toString());
      const resp = respMap.get(snap.questionId.toString());
      const shuffledOptions = snap.optionOrder.map((origIdx) => qDoc.options[origIdx]);
      return {
        index: idx,
        questionId: snap.questionId,
        prompt: qDoc.prompt,
        options: shuffledOptions,
        topicName: snap.topicName,
        topicSlug: snap.topicSlug,
        difficulty: snap.difficulty,
        selectedDisplayIndex: resp?.selectedDisplayIndex ?? null,
        correctDisplayIndex: resp?.correctDisplayIndex ?? null,
        isCorrect: resp?.isCorrect ?? false,
        isUnanswered: resp?.isUnanswered ?? true,
        explanation: qDoc.explanation,
      };
    });

    return res.json({
      attemptId: attempt._id,
      status: attempt.status,
      targetType: attempt.targetType,
      targetId: attempt.targetId,
      targetName: attempt.targetName,
      targetSlug: attempt.targetSlug,
      mode: attempt.mode,
      totalQuestions: attempt.totalQuestions,
      correctCount: attempt.correctCount,
      incorrectCount: attempt.incorrectCount,
      unansweredCount: attempt.unansweredCount,
      scorePercentage: attempt.scorePercentage,
      timeTakenSeconds: attempt.timeTakenSeconds,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      topicBreakdown: attempt.topicBreakdown,
      recommendations: attempt.recommendations,
      recoveryMaterials,
      questions: detailedQuestions,
    });
  } catch (err) {
    next(err);
  }
}

export async function submitQuiz(req, res, next) {
  try {
    const { attemptId } = req.params;
    const { answers, timeTakenSeconds } = req.validatedBody;

    // Atomic transition from in_progress -> submitted prevents duplicate/race submissions
    const attempt = await QuizAttempt.findOneAndUpdate(
      { _id: attemptId, userId: req.user._id, status: 'in_progress' },
      { $set: { status: 'submitted', submittedAt: new Date() } },
      { new: true }
    ).select('+questions.correctDisplayIndex');

    if (!attempt) {
      const existing = await QuizAttempt.findOne({ _id: attemptId, userId: req.user._id });
      if (!existing) {
        return res.status(404).json({ message: 'Quiz attempt not found.' });
      }
      return res.status(409).json({
        message: 'This quiz attempt has already been submitted.',
        attemptId: existing._id,
      });
    }

    const answerMap = new Map(answers.map((a) => [a.questionId.toString(), a]));

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const topicMap = new Map();
    const responseDocs = [];

    for (const snap of attempt.questions) {
      const qIdStr = snap.questionId.toString();
      const submitted = answerMap.get(qIdStr);
      const selectedDisplayIndex =
        submitted && submitted.selectedDisplayIndex !== undefined
          ? submitted.selectedDisplayIndex
          : null;
      const isUnanswered = selectedDisplayIndex === null;
      const isCorrect = !isUnanswered && selectedDisplayIndex === snap.correctDisplayIndex;

      if (isUnanswered) {
        unansweredCount++;
      } else if (isCorrect) {
        correctCount++;
      } else {
        incorrectCount++;
      }

      if (!topicMap.has(snap.topicSlug)) {
        topicMap.set(snap.topicSlug, {
          topicId: snap.topicId,
          topicName: snap.topicName,
          topicSlug: snap.topicSlug,
          total: 0,
          correct: 0,
          incorrect: 0,
          unanswered: 0,
        });
      }
      const tb = topicMap.get(snap.topicSlug);
      tb.total += 1;
      if (isUnanswered) tb.unanswered += 1;
      else if (isCorrect) tb.correct += 1;
      else tb.incorrect += 1;

      responseDocs.push({
        attemptId: attempt._id,
        userId: req.user._id,
        questionId: snap.questionId,
        topicId: snap.topicId,
        topicName: snap.topicName,
        topicSlug: snap.topicSlug,
        selectedDisplayIndex,
        correctDisplayIndex: snap.correctDisplayIndex,
        isCorrect,
        isUnanswered,
        markedForReview: Boolean(submitted?.markedForReview),
      });
    }

    const topicBreakdown = await Promise.all(
      Array.from(topicMap.values()).map(async (tb) => {
        const percentage = Math.round((tb.correct / Math.max(1, tb.total)) * 100);
        const status = classifyTopicStatus(percentage);
        let aiExplanation = '';
        let aiSource = '';
        let recommendedYoutube = {
          url: '',
          title: '',
          channel: '',
        };

        // If score is low (< 75% i.e. YELLOW or RED), automatically generate AI diagnostic concept explanation & attach YouTube resources
        if (status === 'RED' || status === 'YELLOW') {
          try {
            const material = await LearningMaterial.findOne({
              targetId: attempt.targetId,
              topicSlug: tb.topicSlug,
              isActive: true,
            }).lean();

            if (material?.youtubeVideo?.url) {
              recommendedYoutube = material.youtubeVideo;
            } else if (TOPIC_YOUTUBE_RESOURCES[tb.topicSlug]) {
              recommendedYoutube = TOPIC_YOUTUBE_RESOURCES[tb.topicSlug];
            } else {
              recommendedYoutube = {
                url: `https://www.youtube.com/results?search_query=${encodeURIComponent(tb.topicName + ' ' + attempt.targetName + ' preparation tutorial')}`,
                title: `${tb.topicName} Full Tutorial for ${attempt.targetName}`,
                channel: 'YouTube Learning Resource',
              };
            }

            const explanationResult = await generateWeakTopicExplanation({
              topicName: tb.topicName,
              targetName: attempt.targetName,
              educationLevel: req.user?.educationLevel || 'B.Tech Student',
              accuracyPercentage: percentage,
              material,
            });
            aiExplanation = explanationResult.explanation;
            aiSource = explanationResult.source;
          } catch (explainErr) {
            console.error('Error generating AI topic explanation:', explainErr);
          }
        }

        return {
          ...tb,
          percentage,
          status,
          aiExplanation,
          aiSource,
          recommendedYoutube,
        };
      })
    );

    const scorePercentage = Math.round(
      (correctCount / Math.max(1, attempt.totalQuestions)) * 100
    );
    const recommendations = buildRecommendations(topicBreakdown, attempt.targetName);

    const elapsed =
      timeTakenSeconds > 0
        ? Math.min(timeTakenSeconds, attempt.durationSeconds)
        : Math.max(
            1,
            Math.round((Date.now() - new Date(attempt.startedAt).getTime()) / 1000)
          );

    attempt.correctCount = correctCount;
    attempt.incorrectCount = incorrectCount;
    attempt.unansweredCount = unansweredCount;
    attempt.scorePercentage = scorePercentage;
    attempt.timeTakenSeconds = elapsed;
    attempt.topicBreakdown = topicBreakdown;
    attempt.recommendations = recommendations;
    await attempt.save();

    await QuizResponse.insertMany(responseDocs);
    await updateUserProgressAfterQuiz(req.user._id, attempt);

    return res.json({
      message: 'Quiz submitted and scored successfully.',
      attemptId: attempt._id,
      scorePercentage,
      correctCount,
      incorrectCount,
      unansweredCount,
      totalQuestions: attempt.totalQuestions,
      timeTakenSeconds: elapsed,
      topicBreakdown,
      recommendations,
    });
  } catch (err) {
    next(err);
  }
}

export async function getQuizHistory(req, res, next) {
  try {
    const limit = Math.min(50, Number(req.query.limit) || 20);
    const attempts = await QuizAttempt.find({
      userId: req.user._id,
      status: 'submitted',
    })
      .sort({ submittedAt: -1 })
      .limit(limit)
      .select(
        'targetType targetId targetName targetSlug mode scorePercentage correctCount incorrectCount unansweredCount totalQuestions timeTakenSeconds submittedAt topicBreakdown'
      )
      .lean();

    return res.json({ attempts });
  } catch (err) {
    next(err);
  }
}
