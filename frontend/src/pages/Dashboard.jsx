import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
	const navigate = useNavigate();

	return (
		<div className='text-center'>
			<div className='max-w-2xl mx-auto p-10 bg-surface rounded-lg shadow-xl'>
				<h1 className='text-4xl font-bold mb-4'>
					Web Development Proficiency Test
				</h1>
				<p className='text-lg text-text-muted mb-8'>
					This is a timed test designed to assess your skills. You will have 30
					minutes to answer 10 multiple-choice questions. Click the button below
					to begin when you are ready.
				</p>
				<button
					onClick={() => navigate('/exam')}
					className='bg-accent text-white font-bold py-3 px-8 rounded-lg text-xl hover:bg-green-600 transition-transform transform hover:scale-105'
				>
					Start Exam
				</button>
			</div>
		</div>
	);
};

export default Dashboard;
