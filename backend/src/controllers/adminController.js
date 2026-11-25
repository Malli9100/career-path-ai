import { z } from 'zod';
import { User } from '../models/User.js';
import { Role } from '../models/Role.js';
import { Examination } from '../models/Examination.js';
import { Subject } from '../models/Subject.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { LearningMaterial } from '../models/LearningMaterial.js';
import { MockInterview } from '../models/MockInterview.js';
import { QuizAttempt } from '../models/QuizAttempt.js';

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const createTrackSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().trim().min(5),
  category: z.string().optional(),
  skills: z.array(z.string()).optional().default([]),
  eligibility: z.string().optional(),
  recommendedDurationMinutes: z.coerce.number().int().min(5).max(120).optional().default(15),
});

export const createSubjectSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().optional().default(''),
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
  order: z.coerce.number().int().optional().default(0),
});

export const createTopicSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().optional().default(''),
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
  subjectId: z.string().min(1),
  order: z.coerce.number().int().optional().default(0),
});

export const createQuestionSchema = z.object({
  prompt: z.string().trim().min(5),
  options: z.array(z.string().trim().min(1)).length(4),
  correctOptionIndex: z.coerce.number().int().min(0).max(3),
  explanation: z.string().trim().min(3),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
  subjectId: z.string().min(1),
  topicId: z.string().min(1),
});

export const createMaterialSchema = z.object({
  title: z.string().trim().min(3),
  summary: z.string().trim().min(5),
  content: z.string().trim().min(10),
  realWorldExamples: z.array(z.string()).optional().default([]),
  keyTakeaways: z.array(z.string()).optional().default([]),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional().default('beginner'),
  estimatedMinutes: z.coerce.number().int().min(1).max(180).optional().default(10),
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
  topicId: z.string().min(1),
});

export const createInterviewSchema = z.object({
  title: z.string().trim().min(3),
  roundType: z
    .enum(['Technical', 'HR', 'System & Problem Solving', 'Personality Test'])
    .default('Technical'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  targetType: z.enum(['role', 'exam']),
  targetId: z.string().min(1),
  question: z.string().trim().min(5),
  sampleAnswer: z.string().trim().min(10),
  keyPoints: z.array(z.string()).optional().default([]),
  tips: z.array(z.string()).optional().default([]),
});

export async function getAdminStats(req, res, next) {
  try {
    const [
      totalStudents,
      totalRoles,
      totalExams,
      totalQuestions,
      totalMaterials,
      totalInterviews,
      totalSubmittedQuizzes,
      recentAttempts,
      scoreAgg,
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      Role.countDocuments({ isActive: true }),
      Examination.countDocuments({ isActive: true }),
      Question.countDocuments({ isActive: true }),
      LearningMaterial.countDocuments({ isActive: true }),
      MockInterview.countDocuments({ isActive: true }),
      QuizAttempt.countDocuments({ status: 'submitted' }),
      QuizAttempt.find({ status: 'submitted' })
        .sort({ submittedAt: -1 })
        .limit(10)
        .populate('userId', 'fullName email educationLevel')
        .select('targetName scorePercentage submittedAt userId')
        .lean(),
      QuizAttempt.aggregate([
        { $match: { status: 'submitted' } },
        { $group: { _id: null, avgScore: { $avg: '$scorePercentage' } } },
      ]),
    ]);

    return res.json({
      stats: {
        totalStudents,
        totalRoles,
        totalExams,
        totalQuestions,
        totalMaterials,
        totalInterviews,
        totalSubmittedQuizzes,
        platformAverageScore: Math.round(scoreAgg[0]?.avgScore || 0),
      },
      recentAttempts,
    });
  } catch (err) {
    next(err);
  }
}

export async function listStudents(req, res, next) {
  try {
    const students = await User.find({ role: 'student' })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({
      students: students.map((s) => ({
        id: s._id,
        fullName: s.fullName,
        email: s.email,
        educationLevel: s.educationLevel,
        collegeName: s.collegeName,
        graduationYear: s.graduationYear,
        selectedCareerGoal: s.selectedCareerGoal,
        isActive: s.isActive,
        isEmailVerified: s.isEmailVerified,
        createdAt: s.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
}

export async function toggleStudentStatus(req, res, next) {
  try {
    const student = await User.findOne({ _id: req.params.id, role: 'student' });
    if (!student) {
      return res.status(404).json({ message: 'Student not found.' });
    }
    student.isActive = typeof req.body.isActive === 'boolean' ? req.body.isActive : !student.isActive;
    await student.save();
    return res.json({ message: 'Student status updated.', student: student.toSafeJSON() });
  } catch (err) {
    next(err);
  }
}

export async function createExamination(req, res, next) {
  try {
    const data = req.validatedBody;
    const exam = await Examination.create({
      ...data,
      slug: toSlug(data.name),
      category: data.category || 'Government Exam',
    });
    return res.status(201).json({ examination: exam });
  } catch (err) {
    next(err);
  }
}

export async function createRole(req, res, next) {
  try {
    const data = req.validatedBody;
    const role = await Role.create({
      ...data,
      slug: toSlug(data.name),
      category: data.category || 'Software Job Role',
    });
    return res.status(201).json({ role });
  } catch (err) {
    next(err);
  }
}

export async function createSubject(req, res, next) {
  try {
    const data = req.validatedBody;
    const subject = await Subject.create({
      ...data,
      slug: toSlug(data.name),
    });
    return res.status(201).json({ subject });
  } catch (err) {
    next(err);
  }
}

export async function updateSubject(req, res, next) {
  try {
    const updates = { ...req.body };
    if (updates.name) updates.slug = toSlug(updates.name);
    const subject = await Subject.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!subject) return res.status(404).json({ message: 'Subject not found.' });
    return res.json({ subject });
  } catch (err) {
    next(err);
  }
}

export async function createTopic(req, res, next) {
  try {
    const data = req.validatedBody;
    const topic = await Topic.create({
      ...data,
      slug: toSlug(data.name),
    });
    return res.status(201).json({ topic });
  } catch (err) {
    next(err);
  }
}

export async function listAdminQuestions(req, res, next) {
  try {
    const { targetType, targetId, difficulty, topicSlug } = req.query;
    const filter = {};
    if (targetType) filter.targetType = targetType;
    if (targetId) filter.targetId = targetId;
    if (difficulty) filter.difficulty = difficulty;
    if (topicSlug) filter.topicSlug = topicSlug.toLowerCase();

    const questions = await Question.find(filter)
      .select('+correctOptionIndex')
      .populate('topicId', 'name slug')
      .populate('subjectId', 'name')
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    return res.json({ questions });
  } catch (err) {
    next(err);
  }
}

export async function createQuestion(req, res, next) {
  try {
    const data = req.validatedBody;
    const topic = await Topic.findById(data.topicId);
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found.' });
    }
    const question = await Question.create({
      ...data,
      topicSlug: topic.slug,
    });
    return res.status(201).json({ question });
  } catch (err) {
    next(err);
  }
}

export async function updateQuestion(req, res, next) {
  try {
    const updates = { ...req.body };
    if (updates.topicId) {
      const topic = await Topic.findById(updates.topicId);
      if (topic) updates.topicSlug = topic.slug;
    }
    const question = await Question.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    }).select('+correctOptionIndex');
    if (!question) return res.status(404).json({ message: 'Question not found.' });
    return res.json({ question });
  } catch (err) {
    next(err);
  }
}

export async function deleteQuestion(req, res, next) {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question not found.' });
    return res.json({ message: 'Question deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

export async function createLearningMaterial(req, res, next) {
  try {
    const data = req.validatedBody;
    const topic = await Topic.findById(data.topicId);
    if (!topic) return res.status(404).json({ message: 'Topic not found.' });

    const material = await LearningMaterial.create({
      ...data,
      subjectId: topic.subjectId,
      topicSlug: topic.slug,
      topicName: topic.name,
    });
    return res.status(201).json({ material });
  } catch (err) {
    next(err);
  }
}

export async function deleteLearningMaterial(req, res, next) {
  try {
    const mat = await LearningMaterial.findByIdAndDelete(req.params.id);
    if (!mat) return res.status(404).json({ message: 'Learning material not found.' });
    return res.json({ message: 'Learning material deleted.' });
  } catch (err) {
    next(err);
  }
}

export async function createMockInterview(req, res, next) {
  try {
    const data = req.validatedBody;
    const Model = data.targetType === 'role' ? Role : Examination;
    const target = await Model.findById(data.targetId);
    if (!target) return res.status(404).json({ message: 'Target track not found.' });

    const interview = await MockInterview.create({
      ...data,
      targetName: target.name,
    });
    return res.status(201).json({ interview });
  } catch (err) {
    next(err);
  }
}
