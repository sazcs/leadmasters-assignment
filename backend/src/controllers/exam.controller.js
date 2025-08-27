import Question from '../models/question.model.js';

const getQuestions = async (req, res) => {
	try {
		const questions = await Question.aggregate([
			{ $sample: { size: 10 } },
			{
				$project: {
					correctAnswer: 0,
					__v: 0,
					createdAt: 0,
					updatedAt: 0,
				},
			},
		]);
		res.json(questions);
	} catch (error) {
		res.status(500).json({ message: 'Server Error' });
	}
};

const submitExam = async (req, res) => {
	const { answers, totalQuestions } = req.body;
	let score = 0;

	try {
		const questionIds = Object.keys(answers || {});

		if (questionIds.length > 0) {
			const questions = await Question.find({ _id: { $in: questionIds } });
			questions.forEach((question) => {
				if (question.correctAnswer === answers[question._id]) {
					score++;
				}
			});
		}
		res.json({ score, total: totalQuestions || 10 });
	} catch (error) {
		res.status(500).json({ message: 'Server Error' });
	}
};

export { getQuestions, submitExam };
