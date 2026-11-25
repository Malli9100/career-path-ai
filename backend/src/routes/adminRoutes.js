import { Router } from 'express';
import {
  getAdminStats,
  listStudents,
  toggleStudentStatus,
  createExamination,
  createRole,
  createSubject,
  updateSubject,
  createTopic,
  listAdminQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  createLearningMaterial,
  deleteLearningMaterial,
  createMockInterview,
  createTrackSchema,
  createSubjectSchema,
  createTopicSchema,
  createQuestionSchema,
  createMaterialSchema,
  createInterviewSchema,
} from '../controllers/adminController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/students', listStudents);
router.patch('/students/:id/status', toggleStudentStatus);

router.post('/examinations', validateBody(createTrackSchema), createExamination);
router.post('/roles', validateBody(createTrackSchema), createRole);
router.post('/subjects', validateBody(createSubjectSchema), createSubject);
router.put('/subjects/:id', updateSubject);
router.post('/topics', validateBody(createTopicSchema), createTopic);

router.get('/questions', listAdminQuestions);
router.post('/questions', validateBody(createQuestionSchema), createQuestion);
router.put('/questions/:id', updateQuestion);
router.delete('/questions/:id', deleteQuestion);

router.post('/learning-materials', validateBody(createMaterialSchema), createLearningMaterial);
router.delete('/learning-materials/:id', deleteLearningMaterial);

router.post('/mock-interviews', validateBody(createInterviewSchema), createMockInterview);

export default router;
