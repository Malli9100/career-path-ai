import { Router } from 'express';
import {
  getStudentDashboard,
  getProgressAnalytics,
  getWeakTopicRecovery,
} from '../controllers/analyticsController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/dashboard', getStudentDashboard);
router.get('/progress', getProgressAnalytics);
router.get('/weak-topics', getWeakTopicRecovery);

export default router;
