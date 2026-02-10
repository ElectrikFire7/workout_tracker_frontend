import { useState } from 'react';
import { WorkoutSet } from '../../types';

interface WorkoutSetItemProps {
	set: WorkoutSet;
	index: number;
	onUpdate: (setId: string, reps: number, weight: number) => void;
	onDelete: (setId: string) => void;
}

const WorkoutSetItem = ({ set, index, onUpdate, onDelete }: WorkoutSetItemProps) => {
	const [isEditing, setIsEditing] = useState(false);
	const [reps, setReps] = useState(set.reps.toString());
	const [weight, setWeight] = useState(set.weight.toString());

	const handleSave = () => {
		if (set.id) {
			onUpdate(set.id, parseInt(reps), parseFloat(weight));
			setIsEditing(false);
		}
	};

	const handleCancel = () => {
		setReps(set.reps.toString());
		setWeight(set.weight.toString());
		setIsEditing(false);
	};

	const handleDelete = () => {
		if (set.id && confirm('Delete this set?')) {
			onDelete(set.id);
		}
	};

	return (
		<div className='bg-white rounded-lg border border-gray-200 p-4'>
			<div className='flex items-center justify-between'>
				<div className='flex items-center gap-4 flex-1'>
					<div className='w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-semibold text-sm'>
						{index + 1}
					</div>

					{isEditing ?
						<div className='flex gap-3 flex-1'>
							<div className='flex-1'>
								<label className='text-xs text-gray-500 block mb-1'>Reps</label>
								<input
									type='number'
									min='1'
									value={reps}
									onChange={(e) => setReps(e.target.value)}
									className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
								/>
							</div>
							<div className='flex-1'>
								<label className='text-xs text-gray-500 block mb-1'>Weight (kg)</label>
								<input
									type='number'
									min='0'
									step='0.5'
									value={weight}
									onChange={(e) => setWeight(e.target.value)}
									className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
								/>
							</div>
						</div>
					:	<div className='flex gap-6 flex-1'>
							<div>
								<p className='text-xs text-gray-500'>Reps</p>
								<p className='text-lg font-semibold text-gray-800'>{set.reps}</p>
							</div>
							<div>
								<p className='text-xs text-gray-500'>Weight</p>
								<p className='text-lg font-semibold text-gray-800'>{set.weight} kg</p>
							</div>
							<div>
								<p className='text-xs text-gray-500'>Volume</p>
								<p className='text-lg font-semibold text-primary-600'>{set.reps * set.weight} kg</p>
							</div>
						</div>
					}
				</div>

				<div className='flex gap-2 ml-2'>
					{isEditing ?
						<>
							<button onClick={handleSave} className='p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors'>
								<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
									<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
								</svg>
							</button>
							<button onClick={handleCancel} className='p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors'>
								<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
									<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
								</svg>
							</button>
						</>
					:	<>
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
							<button onClick={handleDelete} className='p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors'>
								<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
									/>
								</svg>
							</button>
						</>
					}
				</div>
			</div>
		</div>
	);
};

export default WorkoutSetItem;
