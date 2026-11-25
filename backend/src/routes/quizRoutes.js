import { Router } from 'express';
import {
  startQuiz,
  getQuizAttempt,
  submitQuiz,
  getQuizHistory,
  generateQuizSchema,
  submitQuizSchema,
} from '../controllers/quizController.js';
import { authenticate } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();

router.use(authenticate);

router.post('/generate', validateBody(generateQuizSchema), startQuiz);
router.get('/history', getQuizHistory);
router.get('/attempts/:attemptId', getQuizAttempt);
router.post('/attempts/:attemptId/submit', validateBody(submitQuizSchema), submitQuiz);

export default router;
