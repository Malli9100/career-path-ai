import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { Role } from '../models/Role.js';
import { Examination } from '../models/Examination.js';
import { Subject } from '../models/Subject.js';
import { Topic } from '../models/Topic.js';
import { Question } from '../models/Question.js';
import { LearningMaterial } from '../models/LearningMaterial.js';
import { MockInterview } from '../models/MockInterview.js';
import { UserProgress } from '../models/UserProgress.js';
import { SOFTWARE_ROLES_DATA, GOVERNMENT_EXAMS_DATA } from './seedCatalog.js';
import { LEARNING_MATERIALS_BY_SLUG, MOCK_INTERVIEWS_SEED, TOPIC_YOUTUBE_RESOURCES } from './seedContent.js';

async function seedTrack(trackData, targetType) {
  const TrackModel = targetType === 'role' ? Role : Examination;

  const trackDoc = await TrackModel.create({
    name: trackData.name,
    slug: trackData.slug,
    description: trackData.description,
    icon: trackData.icon,
    ...(targetType === 'role'
      ? { skills: trackData.skills || [] }
      : { eligibility: trackData.eligibility || 'Graduates' }),
    quizDistribution: trackData.quizDistribution || [],
    recommendedDurationMinutes: 15,
    isActive: true,
  });

  const topicMap = new Map();

  for (let sIdx = 0; sIdx < trackData.subjects.length; sIdx++) {
    const subj = trackData.subjects[sIdx];
    const subjSlug = subj.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const subjectDoc = await Subject.create({
      name: subj.name,
      slug: subjSlug,
      targetType,
      targetId: trackDoc._id,
      order: sIdx + 1,
    });

    for (let tIdx = 0; tIdx < subj.topics.length; tIdx++) {
      const top = subj.topics[tIdx];
      const topicDoc = await Topic.create({
        name: top.name,
        slug: top.slug,
        targetType,
        targetId: trackDoc._id,
        subjectId: subjectDoc._id,
        order: tIdx + 1,
      });
      topicMap.set(top.slug, topicDoc);
    }
  }

  // Insert Questions
  const questionDocs = trackData.questions.map((item) => {
    const topicDoc = topicMap.get(item.topicSlug);
    if (!topicDoc) {
      throw new Error(`Missing topic "${item.topicSlug}" for ${trackData.name}`);
    }
    return {
      prompt: item.prompt,
      options: item.options,
      correctOptionIndex: item.correctOptionIndex,
      explanation: item.explanation,
      difficulty: item.difficulty,
      targetType,
      targetId: trackDoc._id,
      subjectId: topicDoc.subjectId,
      topicId: topicDoc._id,
      topicSlug: topicDoc.slug,
      isActive: true,
    };
  });

  await Question.insertMany(questionDocs);

  // Insert specific learning materials if defined, plus auto-generate clean baseline guides for remaining topics
  const customMaterials = LEARNING_MATERIALS_BY_SLUG[trackData.slug] || [];
  const coveredSlugs = new Set();

  for (const mat of customMaterials) {
    const topicDoc = topicMap.get(mat.topicSlug);
    if (!topicDoc) continue;
    coveredSlugs.add(mat.topicSlug);
    const yt = TOPIC_YOUTUBE_RESOURCES[mat.topicSlug] || {
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(mat.title + ' tutorial')}`,
      title: `${mat.title} Complete Tutorial`,
      channel: 'Curated Preparation Video',
    };

    await LearningMaterial.create({
      title: mat.title,
      summary: mat.summary,
      content: mat.content,
      realWorldExamples: mat.realWorldExamples,
      keyTakeaways: mat.keyTakeaways,
      interviewQuestions: mat.interviewQuestions,
      youtubeVideo: yt,
      difficulty: mat.difficulty,
      estimatedMinutes: mat.estimatedMinutes,
      targetType,
      targetId: trackDoc._id,
      subjectId: topicDoc.subjectId,
      topicId: topicDoc._id,
      topicSlug: topicDoc.slug,
      topicName: topicDoc.name,
      isActive: true,
    });
  }

  // Ensure every topic has at least one beginner-friendly learning material for weak-topic recovery
  for (const [slug, topicDoc] of topicMap.entries()) {
    if (coveredSlugs.has(slug)) continue;
    const yt = TOPIC_YOUTUBE_RESOURCES[slug] || {
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(topicDoc.name + ' tutorial for ' + trackData.name)}`,
      title: `${topicDoc.name} Concept Masterclass`,
      channel: 'Recommended Tech / Exam Video',
    };

    await LearningMaterial.create({
      title: `${topicDoc.name} — Core Concept & Recovery Guide`,
      summary: `Structured beginner-friendly study guide for ${topicDoc.name} tailored to ${trackData.name}.`,
      content: `Overview of ${topicDoc.name} for ${trackData.name}:\n\n1. Understand the foundational definitions and core principles of ${topicDoc.name}.\n2. Connect concepts to practical scenarios tested in ${trackData.name} assessments.\n3. Review common mistakes after each quiz attempt and retake a targeted Weak-Topic Recovery Quiz to build mastery above 75%.`,
      realWorldExamples: [
        `Applying ${topicDoc.name} principles directly in ${trackData.name} problem-solving and scenario questions.`,
      ],
      keyTakeaways: [
        `Focus on fundamentals before speed in ${topicDoc.name}.`,
        `Practice at least 10 mixed questions until accuracy reaches GREEN (>= 75%).`,
      ],
      youtubeVideo: yt,
      interviewQuestions: [
        {
          question: `What are the most important fundamentals of ${topicDoc.name} for ${trackData.name}?`,
          answer: `Be ready to define core concepts clearly, explain trade-offs, and walk through one concrete practical example.`,
        },
      ],
      difficulty: 'beginner',
      estimatedMinutes: 8,
      targetType,
      targetId: trackDoc._id,
      subjectId: topicDoc.subjectId,
      topicId: topicDoc._id,
      topicSlug: topicDoc.slug,
      topicName: topicDoc.name,
      isActive: true,
    });
  }

  return trackDoc;
}

export async function runSeed({ force = false } = {}) {
  const existingRoles = await Role.countDocuments();
  const existingExams = await Examination.countDocuments();

  if (!force && (existingRoles > 0 || existingExams > 0)) {
    return { skipped: true };
  }

  if (force) {
    await Promise.all([
      Role.deleteMany({}),
      Examination.deleteMany({}),
      Subject.deleteMany({}),
      Topic.deleteMany({}),
      Question.deleteMany({}),
      LearningMaterial.deleteMany({}),
      MockInterview.deleteMany({}),
    ]);
  }

  const trackBySlug = new Map();

  for (const roleData of SOFTWARE_ROLES_DATA) {
    const doc = await seedTrack(roleData, 'role');
    trackBySlug.set(doc.slug, { doc, targetType: 'role' });
  }

  for (const examData of GOVERNMENT_EXAMS_DATA) {
    const doc = await seedTrack(examData, 'exam');
    trackBySlug.set(doc.slug, { doc, targetType: 'exam' });
  }

  // Seed Mock Interviews (specific + baseline per track so every role/exam has interview prep)
  const seededInterviewTracks = new Set();
  for (const item of MOCK_INTERVIEWS_SEED) {
    const target = trackBySlug.get(item.targetSlug);
    if (!target) continue;
    seededInterviewTracks.add(item.targetSlug);
    await MockInterview.create({
      title: item.title,
      roundType: item.roundType,
      difficulty: item.difficulty,
      targetType: target.targetType,
      targetId: target.doc._id,
      targetName: target.doc.name,
      question: item.question,
      sampleAnswer: item.sampleAnswer,
      keyPoints: item.keyPoints,
      tips: item.tips,
      isActive: true,
    });
  }

  for (const [slug, { doc, targetType }] of trackBySlug.entries()) {
    if (seededInterviewTracks.has(slug)) continue;
    await MockInterview.create([
      {
        title: `${doc.name} Core Concepts Round`,
        roundType: targetType === 'role' ? 'Technical' : 'Personality Test',
        difficulty: 'easy',
        targetType,
        targetId: doc._id,
        targetName: doc.name,
        question: `Explain the core skills and real-world responsibilities expected of a ${doc.name} candidate.`,
        sampleAnswer: `A strong ${doc.name} candidate combines solid theoretical fundamentals with hands-on problem solving, structured communication, and consistent revision across key syllabus topics.`,
        keyPoints: ['core fundamentals', 'practical application', 'structured communication', 'problem solving'],
        tips: ['Structure your answer into 3 clear points with a real example.'],
        isActive: true,
      },
      {
        title: `${doc.name} Situational & HR Readiness`,
        roundType: 'HR',
        difficulty: 'medium',
        targetType,
        targetId: doc._id,
        targetName: doc.name,
        question: `Describe how you approach preparing for weak areas and handling tight deadlines as a ${doc.name} aspirant.`,
        sampleAnswer: `I diagnose weak areas through timed assessments, break complex topics into daily study blocks, practice active recall, and validate progress through follow-up tests so deadlines never catch me unprepared.`,
        keyPoints: ['diagnose weak areas', 'time management', 'active practice', 'measurable improvement'],
        tips: ['Share a genuine personal study or project example.'],
        isActive: true,
      },
    ]);
  }

  // Seed Demo Admin and Demo Student if not present
  const javaRole = trackBySlug.get('java-developer')?.doc;

  const adminCredentials = [
    { email: 'admin@gmail.com', pass: 'admin@1234', name: 'System Administrator' },
    { email: 'admin@careerpath.ai', pass: 'Admin@123', name: 'CareerPath Admin' },
  ];

  for (const adm of adminCredentials) {
    const adminExists = await User.findOne({ email: adm.email });
    if (!adminExists) {
      const adminHash = await bcrypt.hash(adm.pass, 10);
      await User.create({
        fullName: adm.name,
        email: adm.email,
        passwordHash: adminHash,
        role: 'admin',
        educationLevel: 'Graduate',
        collegeName: 'CareerPath AI Platform',
        graduationYear: 2024,
        isEmailVerified: true,
        isActive: true,
      });
    }
  }

  const studentExists = await User.findOne({ email: 'student@careerpath.ai' });
  if (!studentExists) {
    const studentHash = await bcrypt.hash('Student@123', 10);
    const demoStudent = await User.create({
      fullName: 'Aarav Sharma',
      email: 'student@careerpath.ai',
      passwordHash: studentHash,
      role: 'student',
      educationLevel: 'B.Tech 3rd Year',
      collegeName: 'JNTU Kakinada',
      graduationYear: 2027,
      selectedCareerGoal: javaRole
        ? {
            targetType: 'role',
            targetId: javaRole._id,
            targetSlug: javaRole.slug,
            targetName: javaRole.name,
          }
        : undefined,
      isEmailVerified: true,
      isActive: true,
    });
    await UserProgress.create({ userId: demoStudent._id });
  }

  const [roleCount, examCount, questionCount, materialCount, interviewCount] = await Promise.all([
    Role.countDocuments(),
    Examination.countDocuments(),
    Question.countDocuments(),
    LearningMaterial.countDocuments(),
    MockInterview.countDocuments(),
  ]);

  console.log(
    `[Seed] Ready: ${roleCount} roles, ${examCount} exams, ${questionCount} questions, ${materialCount} learning materials, ${interviewCount} mock interviews.`
  );
  return { skipped: false, roleCount, examCount, questionCount };
}

export async function ensureSeeded() {
  return runSeed({ force: false });
}
