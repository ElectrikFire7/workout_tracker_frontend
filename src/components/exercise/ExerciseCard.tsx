import { useNavigate } from 'react-router-dom';
import { Exercise } from '../../types';

interface ExerciseCardProps {
	exercise: Exercise;
	sessionId: string;
}

const ExerciseCard = ({ exercise, sessionId }: ExerciseCardProps) => {
	const navigate = useNavigate();

	const totalVolume = exercise.workoutSets?.reduce((sum, set) => sum + set.reps * set.weight, 0) || 0;
	const totalSets = exercise.workoutSets?.length || 0;

	return (
		<div
			onClick={() => navigate(`/session/${sessionId}/exercise/${exercise.id}`)}
			className='bg-white rounded-xl shadow-md p-5 active:shadow-lg active:scale-[0.98] transition-all cursor-pointer border border-gray-100'
		>
			<div className='flex justify-between items-start mb-3'>
				<div className='flex-1'>
					<h3 className='text-lg font-semibold text-gray-800'>{exercise.exerciseName}</h3>
					<p className='text-sm text-primary-600 font-medium mt-1'>{exercise.targetGroup}</p>
				</div>
				<div className='bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium'>{totalSets} sets</div>
			</div>

			{totalSets > 0 && (
				<div className='mt-3 pt-3 border-t border-gray-100'>
					<div className='grid grid-cols-2 gap-3'>
						<div>
							<p className='text-xs text-gray-500'>Total Volume</p>
							<p className='text-base font-semibold text-gray-800'>{totalVolume} kg</p>
						</div>
						<div>
							<p className='text-xs text-gray-500'>Sets</p>
							<p className='text-base font-semibold text-gray-800'>{totalSets}</p>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default ExerciseCard;
