import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Exam from './pages/Exam';
import Result from './pages/Result';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
	return (
		<div className='min-h-screen'>
			<Header />
			<main className='container mx-auto px-4 py-8'>
				<Routes>
					<Route path='/login' element={<Login />} />
					<Route path='/register' element={<Register />} />
					<Route
						path='/'
						element={
							<ProtectedRoute>
								<Dashboard />
							</ProtectedRoute>
						}
					/>
					<Route
						path='/exam'
						element={
							<ProtectedRoute>
								<Exam />
							</ProtectedRoute>
						}
					/>
					<Route
						path='/result'
						element={
							<ProtectedRoute>
								<Result />
							</ProtectedRoute>
						}
					/>
				</Routes>
			</main>
		</div>
	);
}

export default App;
