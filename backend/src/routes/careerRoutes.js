import { Router } from 'express';
import {
  listCareers,
  getExaminations,
  getRoles,
  getTrackDetails,
  selectCareerGoal,
  selectGoalSchema,
} from '../controllers/careerController.js';
import { authenticate } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();

router.get('/', listCareers);
router.get('/examinations', getExaminations);
router.get('/roles', getRoles);
router.get('/:targetType/:slugOrId', getTrackDetails);
router.post('/select-goal', authenticate, validateBody(selectGoalSchema), selectCareerGoal);

export default router;
