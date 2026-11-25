import { Role } from '../models/Role.js';
import { Examination } from '../models/Examination.js';
import { Subject } from '../models/Subject.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { LearningMaterial } from '../models/LearningMaterial.js';
import { MockInterview } from '../models/MockInterview.js';
import { z } from 'zod';

export const selectGoalSchema = z.object({
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
});

export async function listCareers(req, res, next) {
  try {
    const [examinations, roles] = await Promise.all([
      Examination.find({ isActive: true }).sort({ name: 1 }).lean(),
      Role.find({ isActive: true }).sort({ name: 1 }).lean(),
    ]);

    return res.json({ examinations, roles });
  } catch (err) {
    next(err);
  }
}

export async function getExaminations(req, res, next) {
  try {
    const examinations = await Examination.find({ isActive: true }).sort({ name: 1 }).lean();
    return res.json({ examinations });
  } catch (err) {
    next(err);
  }
}

export async function getRoles(req, res, next) {
  try {
    const roles = await Role.find({ isActive: true }).sort({ name: 1 }).lean();
    return res.json({ roles });
  } catch (err) {
    next(err);
  }
}

export async function getTrackDetails(req, res, next) {
  try {
    const { targetType, slugOrId } = req.params;
    if (!['role', 'exam'].includes(targetType)) {
      return res.status(400).json({ message: 'Invalid track type. Must be role or exam.' });
    }

    const Model = targetType === 'role' ? Role : Examination;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(slugOrId);
    const track = await Model.findOne(
      isObjectId ? { _id: slugOrId, isActive: true } : { slug: slugOrId.toLowerCase(), isActive: true }
    ).lean();

    if (!track) {
      return res.status(404).json({ message: 'Career track not found.' });
    }

    const [subjects, topics, questionCount, materialCount, interviewCount] = await Promise.all([
      Subject.find({ targetType, targetId: track._id }).sort({ order: 1, name: 1 }).lean(),
      Topic.find({ targetType, targetId: track._id }).sort({ order: 1, name: 1 }).lean(),
      Question.countDocuments({ targetType, targetId: track._id, isActive: true }),
      LearningMaterial.countDocuments({ targetType, targetId: track._id, isActive: true }),
      MockInterview.countDocuments({ targetType, targetId: track._id, isActive: true }),
    ]);

    const subjectsWithTopics = subjects.map((subj) => ({
      ...subj,
      topics: topics.filter((t) => t.subjectId.toString() === subj._id.toString()),
    }));

    return res.json({
      targetType,
      track,
      subjects: subjectsWithTopics,
      topics,
      stats: {
        questionCount,
        materialCount,
        interviewCount,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function selectCareerGoal(req, res, next) {
  try {
    const { targetType, targetId } = req.validatedBody;
    const Model = targetType === 'role' ? Role : Examination;
    const target = await Model.findById(targetId);

    if (!target || !target.isActive) {
      return res.status(404).json({ message: 'Selected career goal was not found.' });
    }

    req.user.selectedCareerGoal = {
      targetType,
      targetId: target._id,
      targetSlug: target.slug,
      targetName: target.name,
    };
    await req.user.save();

    return res.json({
      message: `Career goal updated to ${target.name}.`,
      selectedCareerGoal: req.user.selectedCareerGoal,
      user: req.user.toSafeJSON(),
    });
  } catch (err) {
    next(err);
  }
}
