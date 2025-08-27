import api from './api';

const register = (name, email, password) => {
	return api.post('/auth/register', { name, email, password });
};

const login = (email, password) => {
	return api.post('/auth/login', { email, password });
};

const authService = {
	register,
	login,
};

export default authService;
