import express from 'express';
import { getQuestions, submitExam } from '../controllers/exam.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.route('/questions').get(protect, getQuestions);
router.route('/submit').post(protect, submitExam);

export default router;
