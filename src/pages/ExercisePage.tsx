import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCurrentExercise } from '../store/slices/exerciseSlice';
import { setCurrentSession } from '../store/slices/sessionSlice';
import { exerciseApi } from '../api/exerciseApi';
import { sessionApi } from '../api/sessionApi';
import Layout from '../components/layout/Layout';
import WorkoutSetItem from '../components/workoutset/WorkoutSetItem';
import CreateWorkoutSetModal from '../components/workoutset/CreateWorkoutSetModal';

const ExercisePage = () => {
	const { sessionId, exerciseId } = useParams<{ sessionId: string; exerciseId: string }>();
	const navigate = useNavigate();
	const dispatch = useAppDispatch();
	const currentExercise = useAppSelector((state) => state.exercise.currentExercise);
	const [loading, setLoading] = useState(true);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [createLoading, setCreateLoading] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [editName, setEditName] = useState('');
	const [editTargetGroup, setEditTargetGroup] = useState('');

	const targetGroups = ['BACK',
    'CHEST',
    'SHOULDER',
    'BICEPS',
    'TRICEPS',
    'CORE',
    'LEGS',
    'CARDIO'];

	useEffect(() => {
		if (sessionId && exerciseId) {
			loadExercise();
		}
	}, [sessionId, exerciseId]);

	const loadExercise = async () => {
		if (!sessionId || !exerciseId) return;
		setLoading(true);
		try {
			const data = await exerciseApi.getExerciseById(
				exerciseId);
			dispatch(setCurrentExercise(data));
			setEditName(data.exerciseName);
			setEditTargetGroup(data.targetGroup);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to load exercise');
			navigate(`/session/${sessionId}`);
		} finally {
			setLoading(false);
		}
	};

	const handleAddSet = async (reps: number, weight: number) => {
		if (!sessionId || !exerciseId) return;
		setCreateLoading(true);
		try {
			const addedSet = await exerciseApi.addWorkoutSet({ reps, weight, exerciseId: parseInt(exerciseId) });
			const updatedExercise = await exerciseApi.getExerciseById(exerciseId);
			dispatch(setCurrentExercise(updatedExercise));
			setIsModalOpen(false);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to add set');
		} finally {
			setCreateLoading(false);
		}
	};

	const handleUpdateSet = async (setId: string, reps: number, weight: number) => {
		if (!sessionId || !exerciseId) return;
		try {
			const updatedSet = await exerciseApi.updateWorkoutSet(setId, { reps, weight });
			const updatedExercise = await exerciseApi.getExerciseById(exerciseId);
			dispatch(setCurrentExercise(updatedExercise));
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to update set');
		}
	};

	const handleDeleteSet = async (setId: string) => {
		if (!sessionId || !exerciseId) return;
		try {
			const deletedSet = await exerciseApi.deleteWorkoutSet(setId);
			const updatedExercise = await exerciseApi.getExerciseById(exerciseId);
			dispatch(setCurrentExercise(updatedExercise));
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to delete set');
		}
	};

	const handleUpdateExercise = async () => {
		if (!exerciseId) return;
		try {
			const updated = await exerciseApi.updateExercise(exerciseId, {
				exerciseName: editName,
				targetGroup: editTargetGroup,
			});
			dispatch(setCurrentExercise(updated));
			setIsEditing(false);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to update exercise');
		}
	};

	const handleDeleteExercise = async () => {
		if (!sessionId || !exerciseId) return;
		if (!confirm('Are you sure you want to delete this exercise? This will delete all sets.')) {
			return;
		}
		try {
			await exerciseApi.deleteExercise( exerciseId);
			navigate(`/session/${sessionId}`);
		} catch (err: any) {
			alert(err.response?.data?.message || 'Failed to delete exercise');
		}
	};

	const calculateTotalVolume = () => {
		if (!currentExercise?.workoutSets) return 0;
		return currentExercise.workoutSets.reduce((sum, set) => sum + set.reps * set.weight, 0);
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

	if (!currentExercise) {
		return (
			<Layout title='Exercise Not Found' showBack>
				<div className='text-center py-12'>
					<p className='text-gray-600'>Exercise not found</p>
				</div>
			</Layout>
		);
	}

	return (
		<Layout title='Exercise Details' showBack>
			<div className='px-4 py-6'>
				<div className='bg-white rounded-xl shadow-md p-5 mb-6'>
					{isEditing ?
						<div className='space-y-4'>
							<div>
								<label className='block text-sm font-medium text-gray-700 mb-1'>Exercise Name</label>
								<input
									type='text'
									value={editName}
									onChange={(e) => setEditName(e.target.value)}
									className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
								/>
							</div>
							<div>
								<label className='block text-sm font-medium text-gray-700 mb-1'>Target Group</label>
								<select
									value={editTargetGroup}
									onChange={(e) => setEditTargetGroup(e.target.value)}
									className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent'
								>
									{targetGroups.map((group) => (
										<option key={group} value={group}>
											{group}
										</option>
									))}
								</select>
							</div>
							<div className='flex gap-2'>
								<button
									onClick={handleUpdateExercise}
									className='flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 active:bg-primary-800 transition-colors'
								>
									Save
								</button>
								<button
									onClick={() => {
										setIsEditing(false);
										setEditName(currentExercise.exerciseName);
										setEditTargetGroup(currentExercise.targetGroup);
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
									<h2 className='text-2xl font-bold text-gray-800'>{currentExercise.exerciseName}</h2>
									<p className='text-primary-600 font-medium mt-1'>{currentExercise.targetGroup}</p>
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
									<button onClick={handleDeleteExercise} className='p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors'>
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
							<div className='grid grid-cols-2 gap-4 bg-primary-50 rounded-lg p-4'>
								<div>
									<p className='text-sm text-gray-600'>Total Sets</p>
									<p className='text-2xl font-bold text-gray-800'>{currentExercise.workoutSets?.length || 0}</p>
								</div>
								<div>
									<p className='text-sm text-gray-600'>Total Volume</p>
									<p className='text-2xl font-bold text-primary-600'>{calculateTotalVolume()} kg</p>
								</div>
							</div>
						</>
					}
				</div>

				<div className='mb-4'>
					<h3 className='text-lg font-semibold text-gray-800'>Sets</h3>
				</div>

				{currentExercise.workoutSets && currentExercise.workoutSets.length > 0 ?
					<div className='space-y-3'>
						{currentExercise.workoutSets.map((set, index) => (
							<WorkoutSetItem key={set.id} set={set} index={index} onUpdate={handleUpdateSet} onDelete={handleDeleteSet} />
						))}
					</div>
				:	<div className='text-center py-12 bg-white rounded-xl'>
						<svg className='w-20 h-20 mx-auto text-gray-300 mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
						</svg>
						<h3 className='text-lg font-semibold text-gray-700 mb-2'>No sets yet</h3>
						<p className='text-gray-500'>Add your first set to track your progress</p>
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

			<CreateWorkoutSetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleAddSet} loading={createLoading} />
		</Layout>
	);
};

export default ExercisePage;
