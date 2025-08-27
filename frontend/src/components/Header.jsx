import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	return (
		<header className='bg-surface shadow-md'>
			<nav className='container mx-auto px-4 py-4 flex justify-between items-center'>
				<Link to='/' className='text-2xl font-bold text-brand'>
					LeadMasters<span className='text-accent'>AI</span>
				</Link>
				<div className='flex items-center space-x-4'>
					{user ? (
						<>
							<span className='text-text-muted'>Welcome, {user.name}</span>
							<button
								onClick={handleLogout}
								className='bg-brand text-white px-4 py-2 rounded-md hover:bg-brand-hover transition-colors'
							>
								Logout
							</button>
						</>
					) : (
						<>
							<Link to='/login' className='text-text hover:text-brand'>
								Login
							</Link>
							<Link
								to='/register'
								className='bg-brand text-white px-4 py-2 rounded-md hover:bg-brand-hover transition-colors'
							>
								Register
							</Link>
						</>
					)}
				</div>
			</nav>
		</header>
	);
};

export default Header;
