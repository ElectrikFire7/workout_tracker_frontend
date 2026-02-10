import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../store/hooks';
import { setCredentials } from '../../store/slices/authSlice';
import { authApi } from '../../api/authApi';

const LoginForm = () => {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		try {
			const response = await authApi.login({ username, password });
			dispatch(setCredentials(response));
			navigate('/');
		} catch (err: any) {
			setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className='space-y-4'>
			<div>
				<label htmlFor='username' className='block text-sm font-medium text-gray-700 mb-1'>
					Username
				</label>
				<input
					id='username'
					type='text'
					value={username}
					onChange={(e) => setUsername(e.target.value)}
					className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
					required
					autoComplete='username'
				/>
			</div>

			<div>
				<label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-1'>
					Password
				</label>
				<input
					id='password'
					type='password'
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
					required
					autoComplete='current-password'
				/>
			</div>

			{error && <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm'>{error}</div>}

			<button
				type='submit'
				disabled={loading}
				className='w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 active:bg-primary-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-base'
			>
				{loading ? 'Logging in...' : 'Login'}
			</button>
		</form>
	);
};

export default LoginForm;
