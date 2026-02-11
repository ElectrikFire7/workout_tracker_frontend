import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCurrentSession, updateSession, removeSession } from '../store/slices/sessionSlice';
import { sessionApi } from '../api/sessionApi';
import { exerciseApi } from '../api/exerciseApi';
import Layout from '../components/layout/Layout';
import ExerciseCard from '../components/exercise/ExerciseCard';
import CreateExerciseModal from '../components/exercise/CreateExerciseModal';

const SessionPage = () => {
	const { sessionId } = useParams<{ sessionId: string }>();
	const navigate = useNavigate();
	const dispatch = useAppDispatch();
	const currentSession = useAppSelector((state) => state.session.currentSession);
	const [loading, setLoading] = useState(true);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [createLoading, setCreateLoading] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [editDate, setEditDate] = useState('');
	const [editDuration, setEditDuration] = useState('');

	useEffect(() => {
		if (sessionId) {
			loadSession();
		}
	}, [sessionId]);

	const loadSession = async () => {
		if (!sessionId) return;
		setLoading(true);
		try {
			const data = await sessionApi.getSessionById(sessionId);
			dispatch(setCurrentSession(data));
			console.log('Loaded session:', data);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to load session');
			navigate('/');
		} finally {
			setLoading(false);
		}
	};

	const handleCreateExercise = async (exerciseName: string, targetGroup: string) => {
		if (!sessionId) return;
		setCreateLoading(true);
		try {
			const newExercise = await exerciseApi.createExercise({
				exerciseName,
				targetGroup,
				sessionId: parseInt(sessionId),
			});
			const updatedSession = await sessionApi.getSessionById(sessionId);
			dispatch(setCurrentSession(updatedSession));
			setIsModalOpen(false);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to create exercise');
		} finally {
			setCreateLoading(false);
		}
	};

	const handleUpdateSession = async () => {
		if (!sessionId) return;
		try {
			const updated = await sessionApi.updateSession(sessionId, {
				date: editDate,
				duration: parseInt(editDuration),
			});
			console.log('Updated session:', updated);
			dispatch(updateSession(updated));
			dispatch(setCurrentSession(updated));
			setIsEditing(false);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to update session');
		}
	};

	const handleDeleteSession = async () => {
		if (!sessionId) return;
		if (!confirm('Are you sure you want to delete this session? This will delete all exercises and sets.')) {
			return;
		}
		try {
			await sessionApi.deleteSession(sessionId);
			dispatch(removeSession(sessionId));
			navigate('/');
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to delete session');
		}
	};

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		});
	};

	if (loading) {
		return (
			<Layout title='Loading...' showBack>
				<div className='flex justify-center items-center py-12'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600'></div>
				</div>
			</Layout>
		);
	}

	if (!currentSession) {
		return (
			<Layout title='Session Not Found' showBack>
				<div className='text-center py-12'>
					<p className='text-gray-600'>Session not found</p>
				</div>
			</Layout>
		);
	}

	return (
		<Layout title='Workout Session' showBack>
			<div className='px-4 py-6'>
				<div className='bg-white rounded-xl shadow-md p-5 mb-6'>
					{isEditing ?
						<div className='space-y-4'>
							<div>
								<label className='block text-sm font-medium text-gray-700 mb-1'>Date</label>
								<input
									type='date'
									value={editDate}
									onChange={(e) => setEditDate(e.target.value)}
									className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
								/>
							</div>
							<div>
								<label className='block text-sm font-medium text-gray-700 mb-1'>Duration (minutes)</label>
								<input
									type='number'
									min='1'
									value={editDuration}
									onChange={(e) => setEditDuration(e.target.value)}
									className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
								/>
							</div>
							<div className='flex gap-2'>
								<button
									onClick={handleUpdateSession}
									className='flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 active:bg-primary-800 transition-colors'
								>
									Save
								</button>
								<button
									onClick={() => {
										setIsEditing(false);
										setEditDate(currentSession.date.split('T')[0]);
										setEditDuration(currentSession.duration.toString());
									}}
									className='flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors'
								>
									Cancel
								</button>
							</div>
						</div>
					:	<>
							<div className='flex justify-between items-start mb-4'>
								<div>
									<h2 className='text-xl font-bold text-gray-800'>{formatDate(currentSession.day)}</h2>
									<p className='text-gray-600 mt-1'>Duration: {currentSession.duration} minutes</p>
								</div>
								<div className='flex gap-2'>
									<button onClick={() => setIsEditing(true)} className='p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors'>
										<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
											/>
										</svg>
									</button>
									<button onClick={handleDeleteSession} className='p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors'>
										<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
											/>
										</svg>
									</button>
								</div>
							</div>
							<div className='bg-primary-50 rounded-lg p-3'>
								<p className='text-sm text-gray-700'>
									<span className='font-semibold'>{currentSession.exercises?.length || 0}</span> exercises
								</p>
							</div>
						</>
					}
				</div>

				<div className='mb-4'>
					<h3 className='text-lg font-semibold text-gray-800'>Exercises</h3>
				</div>

				{currentSession.exercises && currentSession.exercises.length > 0 ?
					<div className='space-y-4'>
						{currentSession.exercises.map((exercise) => (
							<ExerciseCard key={exercise.id} exercise={exercise} sessionId={sessionId!} />
						))}
					</div>
				:	<div className='text-center py-12 bg-white rounded-xl'>
						<svg className='w-20 h-20 mx-auto text-gray-300 mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
						</svg>
						<h3 className='text-lg font-semibold text-gray-700 mb-2'>No exercises yet</h3>
						<p className='text-gray-500'>Add your first exercise to this session</p>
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

			<CreateExerciseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleCreateExercise} loading={createLoading} />
		</Layout>
	);
};

export default SessionPage;
