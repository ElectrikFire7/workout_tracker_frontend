import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

const LoginRegisterPage = () => {
	const [isLogin, setIsLogin] = useState(true);
	const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

	if (isAuthenticated) {
		return <Navigate to='/' replace />;
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center p-4'>
			<div className='w-full max-w-md'>
				<div className='text-center mb-8'>
					<h1 className='text-4xl font-bold text-white mb-2'>Workout Tracker</h1>
					<p className='text-primary-100'>Track your fitness journey</p>
				</div>

				<div className='bg-white rounded-2xl shadow-2xl p-6 sm:p-8'>
					<div className='flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg'>
						<button
							onClick={() => setIsLogin(true)}
							className={`flex-1 py-2 rounded-md font-medium transition-all ${
								isLogin ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-600 hover:text-gray-800'
							}`}
						>
							Login
						</button>
						<button
							onClick={() => setIsLogin(false)}
							className={`flex-1 py-2 rounded-md font-medium transition-all ${
								!isLogin ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-600 hover:text-gray-800'
							}`}
						>
							Register
						</button>
					</div>

					{isLogin ?
						<LoginForm />
					:	<RegisterForm />}
				</div>

				<p className='text-center text-primary-100 text-sm mt-6'>Your fitness data is secure and private</p>
			</div>
		</div>
	);
};

export default LoginRegisterPage;
