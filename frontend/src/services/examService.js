import api from './api';

const getQuestions = () => {
	return api.get('/exam/questions');
};

const submitExam = (answers, totalQuestions) => {
	return api.post('/exam/submit', { answers, totalQuestions });
};

const examService = {
	getQuestions,
	submitExam,
};

export default examService;
