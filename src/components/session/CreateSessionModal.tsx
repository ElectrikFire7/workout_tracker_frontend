import { useState } from 'react';

interface CreateSessionModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (date: string, duration: number) => void;
	loading?: boolean;
}

const CreateSessionModal = ({ isOpen, onClose, onSubmit, loading = false }: CreateSessionModalProps) => {
	const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
	const [duration, setDuration] = useState('60');

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(date, parseInt(duration));
	};

	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50'>
			<div className='bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md p-6 animate-slide-up'>
				<div className='flex justify-between items-center mb-4'>
					<h2 className='text-xl font-bold text-gray-800'>New Workout Session</h2>
					<button onClick={onClose} className='p-2 hover:bg-gray-100 rounded-lg transition-colors'>
						<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
						</svg>
					</button>
				</div>

				<form onSubmit={handleSubmit} className='space-y-4'>
					<div>
						<label htmlFor='date' className='block text-sm font-medium text-gray-700 mb-1'>
							Date
						</label>
						<input
							id='date'
							type='date'
							value={date}
							onChange={(e) => setDate(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
							required
						/>
					</div>

					<div>
						<label htmlFor='duration' className='block text-sm font-medium text-gray-700 mb-1'>
							Duration (minutes)
						</label>
						<input
							id='duration'
							type='number'
							min='1'
							value={duration}
							onChange={(e) => setDuration(e.target.value)}
							className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base'
							required
						/>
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

export default CreateSessionModal;
