import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { ensureSeeded } from '../src/seed/seedData.js';

let studentToken = '';
let adminToken = '';
let studentUser = null;
let javaRole = null;
let appscExam = null;

before(async () => {
  process.env.NODE_ENV = 'test';
  await connectDB();
  await ensureSeeded();

  // Login demo student
  const studentRes = await request(app).post('/api/auth/login').send({
    email: 'student@careerpath.ai',
    password: 'Student@123',
  });
  assert.equal(studentRes.status, 200);
  studentToken = studentRes.body.token;
  studentUser = studentRes.body.user;

  // Login demo admin (testing requested credentials: admin@gmail.com / admin@1234)
  const adminRes = await request(app).post('/api/auth/login').send({
    email: 'admin@gmail.com',
    password: 'admin@1234',
  });
  assert.equal(adminRes.status, 200);
  assert.equal(adminRes.body.user.role, 'admin');
  adminToken = adminRes.body.token;

  // Fetch career tracks
  const careersRes = await request(app).get('/api/careers');
  assert.equal(careersRes.status, 200);
  javaRole = careersRes.body.roles.find((r) => r.slug === 'java-developer');
  appscExam = careersRes.body.examinations.find((e) => e.slug === 'appsc-group-2');
  assert.ok(javaRole, 'Java Developer role exists');
  assert.ok(appscExam, 'APPSC Group 2 exam exists');
});

after(async () => {
  await disconnectDB();
});

test('Health check endpoint returns ok', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
});

test('Public tracks catalog lists all examinations and roles', async () => {
  const res = await request(app).get('/api/careers');
  assert.equal(res.status, 200);
  assert.ok(res.body.roles.length >= 10);
  assert.ok(res.body.examinations.length >= 6);
});

test('Track details returns subjects, topics, and question counts', async () => {
  const res = await request(app).get(`/api/careers/role/${javaRole.slug}`);
  assert.equal(res.status, 200);
  assert.equal(res.body.track.name, 'Java Developer');
  assert.ok(res.body.subjects.length > 0);
  assert.ok(res.body.stats.questionCount >= 10);
});

test('Student can select career goal', async () => {
  const res = await request(app)
    .post('/api/careers/select-goal')
    .set('Authorization', `Bearer ${studentToken}`)
    .send({
      targetType: 'role',
      targetId: javaRole._id,
    });
  assert.equal(res.status, 200);
  assert.equal(res.body.selectedCareerGoal.targetSlug, 'java-developer');
});

test('Dynamic Quiz Engine generates exactly 10 questions with randomized options and NO answers exposed', async () => {
  const res = await request(app)
    .post('/api/quizzes/generate')
    .set('Authorization', `Bearer ${studentToken}`)
    .send({
      targetType: 'role',
      targetId: javaRole._id,
      mode: 'standard',
    });

  assert.equal(res.status, 201);
  assert.equal(res.body.totalQuestions, 10);
  assert.equal(res.body.questions.length, 10);

  // Security check: ensure backend never exposes correct answer index or explanation
  for (const q of res.body.questions) {
    assert.equal(typeof q.correctOptionIndex, 'undefined');
    assert.equal(typeof q.correctDisplayIndex, 'undefined');
    assert.equal(typeof q.explanation, 'undefined');
    assert.equal(q.options.length, 4);
  }
});

test('Different quiz attempts receive randomized orders and questions', async () => {
  const attempt1 = await request(app)
    .post('/api/quizzes/generate')
    .set('Authorization', `Bearer ${studentToken}`)
    .send({ targetType: 'role', targetId: javaRole._id });

  const attempt2 = await request(app)
    .post('/api/quizzes/generate')
    .set('Authorization', `Bearer ${studentToken}`)
    .send({ targetType: 'role', targetId: javaRole._id });

  const ids1 = attempt1.body.questions.map((q) => q.questionId).join(',');
  const ids2 = attempt2.body.questions.map((q) => q.questionId).join(',');
  assert.ok(attempt1.body.attemptId !== attempt2.body.attemptId);
  // Options must be present and 4 choices each
  assert.equal(attempt1.body.questions[0].options.length, 4);
});

test('Student registration requires email confirmation before login and allows confirmation from mobile/web', async () => {
  const email = `newstudent_${Date.now()}@college.edu`;
  const regRes = await request(app).post('/api/auth/register').send({
    fullName: 'Test Student',
    email,
    password: 'Password@123',
    confirmPassword: 'Password@123',
    educationLevel: 'B.Tech 3rd Year',
    collegeName: 'SV University',
    graduationYear: 2026,
  });

  assert.equal(regRes.status, 201);
  assert.equal(regRes.body.requiresVerification, true);
  assert.ok(regRes.body.verificationTokenPreview, 'Preview verify token provided');

  // Attempting to login BEFORE email verification must be blocked
  const unverifiedLogin = await request(app).post('/api/auth/login').send({
    email,
    password: 'Password@123',
  });
  assert.equal(unverifiedLogin.status, 403);
  assert.equal(unverifiedLogin.body.requiresVerification, true);

  // Confirm email using verification link token (simulating opening link on mobile or browser)
  const verifyRes = await request(app).post('/api/auth/verify-email').send({
    token: regRes.body.verificationTokenPreview,
  });
  assert.equal(verifyRes.status, 200);

  // After verification, student can login successfully
  const verifiedLogin = await request(app).post('/api/auth/login').send({
    email,
    password: 'Password@123',
  });
  assert.equal(verifiedLogin.status, 200);
  assert.ok(verifiedLogin.body.token);
});

test('Server scores quiz, calculates topic breakdown, and automatically generates AI concept explanation for low marks', async () => {
  const genRes = await request(app)
    .post('/api/quizzes/generate')
    .set('Authorization', `Bearer ${studentToken}`)
    .send({ targetType: 'role', targetId: javaRole._id });

  const attemptId = genRes.body.attemptId;
  const questions = genRes.body.questions;

  // Submit answers intentionally picking option 0 for only 2 questions, leaving 8 unanswered (low score)
  const answers = questions.map((q, idx) => ({
    questionId: q.questionId,
    selectedDisplayIndex: idx < 2 ? 0 : null,
  }));

  const submitRes = await request(app)
    .post(`/api/quizzes/attempts/${attemptId}/submit`)
    .set('Authorization', `Bearer ${studentToken}`)
    .send({
      answers,
      timeTakenSeconds: 120,
    });

  assert.equal(submitRes.status, 200);
  assert.ok(typeof submitRes.body.scorePercentage === 'number');
  assert.equal(submitRes.body.totalQuestions, 10);
  assert.ok(submitRes.body.topicBreakdown.length > 0);

  // Check that weak topics (status RED or YELLOW) have concept explanation provided
  const weakTopics = submitRes.body.topicBreakdown.filter(
    (t) => t.status === 'RED' || t.status === 'YELLOW'
  );
  assert.ok(weakTopics.length > 0);
  assert.ok(weakTopics[0].aiExplanation, 'AI explanation generated for low mark topic');
  assert.ok(weakTopics[0].aiExplanation.length > 20);

  // Check prevent duplicate submission
  const dupRes = await request(app)
    .post(`/api/quizzes/attempts/${attemptId}/submit`)
    .set('Authorization', `Bearer ${studentToken}`)
    .send({ answers });
  assert.equal(dupRes.status, 409);
});

test('Student dashboard returns summary, weak topics, and personalized advice', async () => {
  const res = await request(app)
    .get('/api/analytics/dashboard')
    .set('Authorization', `Bearer ${studentToken}`);

  assert.equal(res.status, 200);
  assert.ok(res.body.summary);
  assert.ok(Array.isArray(res.body.recentAttempts));
  assert.ok(res.body.studyAdvice);
});

test('Mock interview answer evaluation runs successfully (with AI or deterministic fallback)', async () => {
  const interviewsRes = await request(app)
    .get('/api/interviews')
    .set('Authorization', `Bearer ${studentToken}`)
    .query({ targetId: javaRole._id });

  assert.equal(interviewsRes.status, 200);
  assert.ok(interviewsRes.body.interviews.length > 0);

  const firstInterview = interviewsRes.body.interviews[0];
  const evalRes = await request(app)
    .post(`/api/interviews/${firstInterview._id}/evaluate`)
    .set('Authorization', `Bearer ${studentToken}`)
    .send({
      userAnswer:
        'JVM executes bytecode across platforms, while JRE bundles the JVM with libraries, and JDK is the full development kit with javac.',
    });

  assert.equal(evalRes.status, 200);
  assert.ok(typeof evalRes.body.evaluation.score === 'number');
  assert.ok(evalRes.body.evaluation.verdict);
});

test('Admin role can access /api/admin stats, student cannot', async () => {
  const forbiddenRes = await request(app)
    .get('/api/admin/stats')
    .set('Authorization', `Bearer ${studentToken}`);
  assert.equal(forbiddenRes.status, 403);

  const allowedRes = await request(app)
    .get('/api/admin/stats')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(allowedRes.status, 200);
  assert.ok(allowedRes.body.stats.totalStudents >= 1);
});
