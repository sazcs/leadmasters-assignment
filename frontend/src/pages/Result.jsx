import { useLocation, Link } from 'react-router-dom';

const Result = () => {
	const location = useLocation();
	const { result, questions } = location.state || {};

	if (!result) {
		return (
			<div className='text-center'>
				<h1 className='text-3xl font-bold mb-4'>No result data available.</h1>
				<p className='text-text-muted mb-6'>
					Please complete an exam to see your results.
				</p>
				<Link
					to='/'
					className='px-6 py-2 text-white bg-brand rounded-md hover:bg-brand-hover'
				>
					Back to Dashboard
				</Link>
			</div>
		);
	}

	const percentage = ((result.score / result.total) * 100).toFixed(2);
	const isPassed = percentage >= 50;

	return (
		<div className='max-w-4xl mx-auto p-8 bg-surface rounded-lg shadow-xl'>
			<h1 className='text-4xl font-bold text-center mb-2'>Exam Result</h1>
			<p className='text-center text-text-muted mb-8'>
				Here is your performance summary.
			</p>

			<div
				className={`text-center p-8 rounded-lg mb-8 ${
					isPassed ? 'bg-green-500/10' : 'bg-red-500/10'
				}`}
			>
				<h2
					className={`text-6xl font-bold ${
						isPassed ? 'text-accent' : 'text-red-500'
					}`}
				>
					{percentage}%
				</h2>
				<p className='text-2xl font-semibold mt-2'>
					You scored {result.score} out of {result.total}
				</p>
				<p
					className={`mt-4 text-xl font-bold ${
						isPassed ? 'text-accent' : 'text-red-500'
					}`}
				>
					{isPassed ? 'Congratulations! You Passed!' : 'Better Luck Next Time!'}
				</p>
			</div>

			<div className='text-center'>
				<Link
					to='/'
					className='px-8 py-3 text-lg text-white bg-brand rounded-md hover:bg-brand-hover'
				>
					Back to Dashboard
				</Link>
			</div>
		</div>
	);
};

export default Result;
