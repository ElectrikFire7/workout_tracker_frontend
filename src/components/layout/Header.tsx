import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';

interface HeaderProps {
	title: string;
	showBack?: boolean;
	onBack?: () => void;
}

const Header = ({ title, showBack = false, onBack }: HeaderProps) => {
	const navigate = useNavigate();
	const dispatch = useAppDispatch();
	const user = useAppSelector((state) => state.auth.user);

	const handleLogout = () => {
		dispatch(logout());
		navigate('/login');
	};

	const handleBack = () => {
		if (onBack) {
			onBack();
		} else {
			navigate(-1);
		}
	};

	return (
		<header className='bg-primary-600 text-white shadow-lg sticky top-0 z-50'>
			<div className='flex items-center justify-between px-4 py-4'>
				<div className='flex items-center gap-3'>
					{showBack && (
						<button onClick={handleBack} className='p-2 hover:bg-primary-700 rounded-lg active:bg-primary-800 transition-colors'>
							<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
								<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
							</svg>
						</button>
					)}
					<h1 className='text-xl font-bold'>{title}</h1>
				</div>
				{user && (
					<button
						onClick={handleLogout}
						className='px-4 py-2 bg-primary-700 hover:bg-primary-800 rounded-lg text-sm font-medium active:bg-primary-900 transition-colors'
					>
						Logout
					</button>
				)}
			</div>
		</header>
	);
};

export default Header;
