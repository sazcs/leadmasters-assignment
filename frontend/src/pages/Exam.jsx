import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import examService from '../services/examService';
import Spinner from '../components/Spinner';

const EXAM_DURATION = 10 * 60;

const Exam = () => {
	const [questions, setQuestions] = useState([]);
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
	const [answers, setAnswers] = useState({});
	const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = useCallback(async () => {
		try {
			const response = await examService.submitExam(answers, questions.length);
			navigate('/result', {
				state: { result: response.data, questions, answers },
			});
		} catch (err) {
			setError('Failed to submit the exam. Please try again.');
		}
	}, [answers, navigate, questions]);

	useEffect(() => {
		const fetchQuestions = async () => {
			try {
				const response = await examService.getQuestions();
				setQuestions(response.data);
			} catch (err) {
				setError('Failed to load questions. Please try again later.');
			} finally {
				setLoading(false);
			}
		};
		fetchQuestions();
	}, []);

	useEffect(() => {
		if (!loading && questions.length > 0) {
			const timer = setInterval(() => {
				setTimeLeft((prevTime) => {
					if (prevTime <= 1) {
						clearInterval(timer);
						handleSubmit();
						return 0;
					}
					return prevTime - 1;
				});
			}, 1000);

			return () => clearInterval(timer);
		}
	}, [loading, questions, handleSubmit]);

	const handleOptionChange = (questionId, option) => {
		setAnswers({ ...answers, [questionId]: option });
	};

	const handleNext = () => {
		if (currentQuestionIndex < questions.length - 1) {
			setCurrentQuestionIndex(currentQuestionIndex + 1);
		}
	};

	const handlePrevious = () => {
		if (currentQuestionIndex > 0) {
			setCurrentQuestionIndex(currentQuestionIndex - 1);
		}
	};

	if (loading) return <Spinner />;
	if (error) return <p className='text-center text-red-500'>{error}</p>;
	if (questions.length === 0)
		return <p className='text-center'>No questions available.</p>;

	const currentQuestion = questions[currentQuestionIndex];
	const minutes = Math.floor(timeLeft / 60);
	const seconds = timeLeft % 60;

	return (
		<div className='max-w-4xl mx-auto p-6 bg-surface rounded-lg shadow-xl'>
			<div className='flex justify-between items-center mb-6'>
				<h2 className='text-2xl font-bold text-accent'>
					Question {currentQuestionIndex + 1}/{questions.length}
				</h2>
				<div className='text-2xl font-bold text-red-500'>
					Time Left: {String(minutes).padStart(2, '0')}:
					{String(seconds).padStart(2, '0')}
				</div>
			</div>

			<div className='mb-8'>
				<p className='text-xl text-text mb-4'>{currentQuestion.questionText}</p>
				<div className='space-y-3'>
					{currentQuestion.options.map((option, index) => (
						<label
							key={index}
							className='flex items-center p-3 w-full text-lg rounded-md bg-bg hover:bg-brand/20 cursor-pointer transition-colors'
						>
							<input
								type='radio'
								name={currentQuestion._id}
								value={option}
								checked={answers[currentQuestion._id] === option}
								onChange={() => handleOptionChange(currentQuestion._id, option)}
								className='w-5 h-5 mr-4 accent-brand'
							/>
							{option}
						</label>
					))}
				</div>
			</div>

			<div className='flex justify-between items-center'>
				<button
					onClick={handlePrevious}
					disabled={currentQuestionIndex === 0}
					className='px-6 py-2 text-white bg-brand rounded-md hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed'
				>
					Previous
				</button>
				{currentQuestionIndex === questions.length - 1 ? (
					<button
						onClick={handleSubmit}
						className='px-6 py-2 text-white bg-accent rounded-md hover:bg-green-600'
					>
						Submit Exam
					</button>
				) : (
					<button
						onClick={handleNext}
						className='px-6 py-2 text-white bg-brand rounded-md hover:bg-brand-hover'
					>
						Next
					</button>
				)}
			</div>
		</div>
	);
};

export default Exam;
