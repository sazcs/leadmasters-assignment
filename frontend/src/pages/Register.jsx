import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';

const Register = () => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const { login } = useAuth();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		setLoading(true);
		try {
			const response = await authService.register(name, email, password);
			login(response.data);
			navigate('/');
		} catch (err) {
			setError(err.response?.data?.message || 'Registration failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='flex justify-center items-center mt-10'>
			<div className='w-full max-w-md p-8 space-y-6 bg-surface rounded-lg shadow-lg'>
				<h2 className='text-3xl font-bold text-center text-text'>
					Create Account
				</h2>
				<form onSubmit={handleSubmit} className='space-y-6'>
					{error && <p className='text-red-500 text-center'>{error}</p>}
					<div>
						<label className='block text-sm font-medium text-text-muted'>
							Name
						</label>
						<input
							type='text'
							value={name}
							onChange={(e) => setName(e.target.value)}
							required
							className='w-full px-3 py-2 mt-1 text-text bg-bg border border-surface rounded-md focus:outline-none focus:ring-2 focus:ring-brand'
						/>
					</div>
					<div>
						<label className='block text-sm font-medium text-text-muted'>
							Email
						</label>
						<input
							type='email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							className='w-full px-3 py-2 mt-1 text-text bg-bg border border-surface rounded-md focus:outline-none focus:ring-2 focus:ring-brand'
						/>
					</div>
					<div>
						<label className='block text-sm font-medium text-text-muted'>
							Password
						</label>
						<input
							type='password'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							className='w-full px-3 py-2 mt-1 text-text bg-bg border border-surface rounded-md focus:outline-none focus:ring-2 focus:ring-brand'
						/>
					</div>
					<button
						type='submit'
						disabled={loading}
						className='w-full py-2 px-4 text-white bg-brand rounded-md hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg focus:ring-brand disabled:opacity-50'
					>
						{loading ? 'Registering...' : 'Register'}
					</button>
				</form>
				<p className='text-center text-text-muted'>
					Already have an account?{' '}
					<Link to='/login' className='text-brand hover:underline'>
						Login here
					</Link>
				</p>
			</div>
		</div>
	);
};

export default Register;
