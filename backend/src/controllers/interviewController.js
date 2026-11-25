import { z } from 'zod';
import { MockInterview } from '../models/MockInterview.js';
import { UserProgress } from '../models/UserProgress.js';
import { evaluateInterviewAnswer } from '../services/aiService.js';
import { recordActivityEvent } from '../services/analyticsService.js';

export const evaluateInterviewSchema = z.object({
  userAnswer: z.string().trim().min(1, 'Please write your interview response before evaluating.'),
});

export async function listMockInterviews(req, res, next) {
  try {
    const { targetType, targetId, roundType, difficulty } = req.query;
    const filter = { isActive: true };
    if (targetType) filter.targetType = targetType;
    if (targetId) filter.targetId = targetId;
    if (roundType) filter.roundType = roundType;
    if (difficulty) filter.difficulty = difficulty;

    const [interviews, progress] = await Promise.all([
      MockInterview.find(filter).sort({ roundType: 1, difficulty: 1 }).lean(),
      UserProgress.findOne({ userId: req.user._id }).lean(),
    ]);

    const practicedSet = new Set(
      (progress?.practicedInterviewIds || []).map((id) => id.toString())
    );

    return res.json({
      interviews: interviews.map((item) => ({
        ...item,
        isPracticed: practicedSet.has(item._id.toString()),
      })),
    });
  } catch (err) {
    next(err);
  }
}

export async function evaluateMockInterview(req, res, next) {
  try {
    const interview = await MockInterview.findById(req.params.id).lean();
    if (!interview || !interview.isActive) {
      return res.status(404).json({ message: 'Mock interview question not found.' });
    }

    const evaluation = await evaluateInterviewAnswer({
      question: interview.question,
      sampleAnswer: interview.sampleAnswer,
      keyPoints: interview.keyPoints,
      userAnswer: req.validatedBody.userAnswer,
      roleName: interview.targetName,
    });

    await recordActivityEvent(req.user._id, 'interviewsPracticed', interview._id);

    return res.json({
      interviewId: interview._id,
      evaluation,
      sampleAnswer: interview.sampleAnswer,
      tips: interview.tips,
    });
  } catch (err) {
    next(err);
  }
}
