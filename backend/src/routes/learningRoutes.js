import { Router } from 'express';
import {
  listLearningMaterials,
  getLearningMaterial,
  markMaterialCompleted,
  explainConceptWithAI,
  aiExplainSchema,
} from '../controllers/learningController.js';
import { authenticate } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { aiRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.use(authenticate);

router.get('/', listLearningMaterials);
router.post('/ai-explain', aiRateLimiter, validateBody(aiExplainSchema), explainConceptWithAI);
router.get('/:id', getLearningMaterial);
router.post('/:id/complete', markMaterialCompleted);

export default router;
