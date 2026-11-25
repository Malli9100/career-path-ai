import { Router } from 'express';
import {
  listMockInterviews,
  evaluateMockInterview,
  evaluateInterviewSchema,
} from '../controllers/interviewController.js';
import { authenticate } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { aiRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.use(authenticate);

router.get('/', listMockInterviews);
router.post('/:id/evaluate', aiRateLimiter, validateBody(evaluateInterviewSchema), evaluateMockInterview);

export default router;
