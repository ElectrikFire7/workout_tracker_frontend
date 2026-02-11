import axiosInstance from './axiosConfig';
import { Exercise, WorkoutSet } from '../types';

export const exerciseApi = {
	getExerciseById: async (exerciseId: string): Promise<Exercise> => {
		const response = await axiosInstance.get<Exercise>(`/exercises/${exerciseId}`);
		return response.data;
	},

	createExercise: async (exercise: Partial<Exercise>): Promise<Exercise> => {
		const response = await axiosInstance.post<Exercise>(`/exercises`, exercise);
		return response.data;
	},

	updateExercise: async (exerciseId: string, exercise: Partial<Exercise>): Promise<Exercise> => {
		const response = await axiosInstance.patch<Exercise>(`/exercises/update/${exerciseId}`, exercise);
		return response.data;
	},

	deleteExercise: async (exerciseId: string): Promise<void> => {
		await axiosInstance.delete(`/exercises/delete/${exerciseId}`);
	},

	addWorkoutSet: async (workoutSet: Partial<WorkoutSet>): Promise<Exercise> => {
		const response = await axiosInstance.post<Exercise>(`/workoutset`, workoutSet);
		return response.data;
	},

	updateWorkoutSet: async (setId: string, workoutSet: Partial<WorkoutSet>): Promise<Exercise> => {
		const response = await axiosInstance.patch<Exercise>(`/workoutset/update/${setId}`, workoutSet);
		return response.data;
	},

	deleteWorkoutSet: async (setId: string): Promise<Exercise> => {
		const response = await axiosInstance.delete<Exercise>(`/workoutset/delete/${setId}`);
		return response.data;
	},
};
