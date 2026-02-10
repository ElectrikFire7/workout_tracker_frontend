import { useState } from 'react';

interface CreateWorkoutSetModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (reps: number, weight: number) => void;
	loading?: boolean;
}

const CreateWorkoutSetModal = ({ isOpen, onClose, onSubmit, loading = false }: CreateWorkoutSetModalProps) => {
	const [reps, setReps] = useState('10');
	const [weight, setWeight] = useState('20');

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(parseInt(reps), parseFloat(weight));
	};

	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50'>
			<div className='bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md p-6 animate-slide-up'>
				<div className='flex justify-between items-center mb-4'>
					<h2 className='text-xl font-bold text-gray-800'>Add Set</h2>
					<button onClick={onClose} className='p-2 hover:bg-gray-100 rounded-lg transition-colors'>
						<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
						</svg>
					</button>
				</div>

				<form onSubmit={handleSubmit} className='space-y-4'>
					<div>
						<label htmlFor='reps' className='block text-sm font-medium text-gray-700 mb-1'>
							Reps
						</label>
						<input
							id='reps'
							type='number'
							min='1'
							value={reps}
							onChange={(e) => setReps(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
							required
						/>
					</div>

					<div>
						<label htmlFor='weight' className='block text-sm font-medium text-gray-700 mb-1'>
							Weight (kg)
						</label>
						<input
							id='weight'
							type='number'
							min='0'
							step='0.5'
							value={weight}
							onChange={(e) => setWeight(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
							required
						/>
					</div>

					<div className='bg-gray-50 rounded-lg p-3'>
						<p className='text-sm text-gray-600'>
							Volume: <span className='font-semibold text-primary-600'>{parseInt(reps || '0') * parseFloat(weight || '0')} kg</span>
						</p>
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
							{loading ? 'Adding...' : 'Add Set'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CreateWorkoutSetModal;
