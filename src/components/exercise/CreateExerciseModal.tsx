import { useState } from 'react';

interface CreateExerciseModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (exerciseName: string, targetGroup: string) => void;
	loading?: boolean;
}

const CreateExerciseModal = ({ isOpen, onClose, onSubmit, loading = false }: CreateExerciseModalProps) => {
	const [exerciseName, setExerciseName] = useState('');
	const [targetGroup, setTargetGroup] = useState('');

	const targetGroups = ['BACK',
    'CHEST',
    'SHOULDER',
    'BICEPS',
    'TRICEPS',
    'CORE',
    'LEGS',
    'CARDIO'];

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(exerciseName, targetGroup);
		setExerciseName('');
		setTargetGroup('');
	};

	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50'>
			<div className='bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md p-6 animate-slide-up'>
				<div className='flex justify-between items-center mb-4'>
					<h2 className='text-xl font-bold text-gray-800'>New Exercise</h2>
					<button onClick={onClose} className='p-2 hover:bg-gray-100 rounded-lg transition-colors'>
						<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
						</svg>
					</button>
				</div>

				<form onSubmit={handleSubmit} className='space-y-4'>
					<div>
						<label htmlFor='exerciseName' className='block text-sm font-medium text-gray-700 mb-1'>
							Exercise Name
						</label>
						<input
							id='exerciseName'
							type='text'
							value={exerciseName}
							onChange={(e) => setExerciseName(e.target.value)}
							placeholder='e.g., Bench Press'
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
							required
						/>
					</div>

					<div>
						<label htmlFor='targetGroup' className='block text-sm font-medium text-gray-700 mb-1'>
							Target Group
						</label>
						<select
							id='targetGroup'
							value={targetGroup}
							onChange={(e) => setTargetGroup(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
							required
						>
							<option value=''>Select target group</option>
							{targetGroups.map((group) => (
								<option key={group} value={group}>
									{group}
								</option>
							))}
						</select>
					</div>

					<div className='flex gap-3 pt-2'>
						<button
							type='button'
							onClick={onClose}
							className='flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors'
						>
							Cancel
						</button>
						<button
							type='submit'
							disabled={loading}
							className='flex-1 px-4 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 active:bg-primary-800 disabled:bg-gray-400 transition-colors'
						>
							{loading ? 'Creating...' : 'Create'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CreateExerciseModal;
