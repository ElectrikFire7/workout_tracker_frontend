import { useNavigate } from 'react-router-dom';
import { Session } from '../../types';

interface SessionCardProps {
	session: Session;
}

const SessionCard = ({ session }: SessionCardProps) => {
	const navigate = useNavigate();

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		console.log('Original date string:', dateString);
		console.log('Parsed date object:', date);
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
		});
	};

	const formatDuration = (minutes: number) => {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		if (hours > 0) {
			return `${hours}h ${mins}m`;
		}
		return `${mins}m`;
	};

	return (
		<div
			onClick={() => navigate(`/session/${session.id}`)}
			className='bg-white rounded-xl shadow-md p-5 active:shadow-lg active:scale-[0.98] transition-all cursor-pointer border border-gray-100'
		>
			<div className='flex justify-between items-start mb-3'>
				<div>
					<h3 className='text-lg font-semibold text-gray-800'>{formatDate(session.day)}</h3>
					<p className='text-sm text-gray-500 mt-1'>Duration: {formatDuration(session.duration)}</p>
				</div>
				<div className='bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium'>{session.exercises?.length || 0} exercises</div>
			</div>

			{session.exercises && session.exercises.length > 0 && (
				<div className='mt-3 pt-3 border-t border-gray-100'>
					<div className='flex flex-wrap gap-2'>
						{session.exercises.slice(0, 3).map((exercise, index) => (
							<span key={index} className='text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md'>
								{exercise.exerciseName}
							</span>
						))}
						{session.exercises.length > 3 && <span className='text-xs text-gray-500 px-2 py-1'>+{session.exercises.length - 3} more</span>}
					</div>
				</div>
			)}
		</div>
	);
};

export default SessionCard;
