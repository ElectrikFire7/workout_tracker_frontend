import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setSessions, addSession, setLoading, setError } from '../store/slices/sessionSlice';
import { sessionApi } from '../api/sessionApi';
import Layout from '../components/layout/Layout';
import SessionCard from '../components/session/SessionCard';
import CreateSessionModal from '../components/session/CreateSessionModal';
import { logout } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

const UserHomePage = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const { sessions, loading, error } = useAppSelector((state) => state.session);
	const user = useAppSelector((state) => state.auth.user);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [createLoading, setCreateLoading] = useState(false);

	const handleLogout = () => {
        dispatch(logout()); 
        navigate('/login'); 
    };

	useEffect(() => {
		loadSessions();
	}, []);

	const loadSessions = async () => {
		dispatch(setLoading(true));
		try {
			const data = await sessionApi.getAllSessions();
			dispatch(setSessions(data));
		} catch (err: any) {
			dispatch(setError(err.response?.data?.message || 'Failed to load sessions'));
		}
	};

	const handleCreateSession = async (day: string, duration: number) => {
		setCreateLoading(true);
		try {
			const newSession = await sessionApi.createSession({ day, duration });
			dispatch(addSession(newSession));
			setIsModalOpen(false);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to create session');
		} finally {
			setCreateLoading(false);
		}
	};

	return (
		<Layout title={`Welcome, ${user?.username || 'User'}`}>
			<div className='px-4 py-6'>
				<div className='flex justify-between items-center mb-6'>
					<div>
						<h2 className='text-2xl font-bold text-gray-800'>Your Workouts</h2>
						<p className='text-gray-600 text-sm mt-1'>{sessions.length} sessions recorded</p>
					</div>
					<button 
                        onClick={handleLogout}
                        className='px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-red-200'
                    >
                        Logout
                    </button>
				</div>

				{error && <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4'>{error}</div>}

				{loading ?
					<div className='flex justify-center items-center py-12'>
						<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600'></div>
					</div>
				: sessions.length === 0 ?
					<div className='text-center py-12'>
						<svg className='w-24 h-24 mx-auto text-gray-300 mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={1.5}
								d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
							/>
						</svg>
						<h3 className='text-xl font-semibold text-gray-700 mb-2'>No workouts yet</h3>
						<p className='text-gray-500 mb-6'>Start tracking your fitness journey today!</p>
					</div>
				:	<div className='space-y-4'>
						{sessions.map((session) => (
							<SessionCard key={session.id} session={session} />
						))}
					</div>
				}
			</div>

			<button
				onClick={() => setIsModalOpen(true)}
				className='fixed bottom-6 right-6 w-16 h-16 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 active:bg-primary-800 transition-all flex items-center justify-center'
			>
				<svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
					<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
				</svg>
			</button>

			<CreateSessionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleCreateSession} loading={createLoading} />
		</Layout>
	);
};

export default UserHomePage;
