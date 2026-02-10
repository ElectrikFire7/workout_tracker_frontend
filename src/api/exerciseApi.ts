import axiosInstance from './axiosConfig';
import { Exercise, WorkoutSet } from '../types';

export const exerciseApi = {
	getExerciseById: async (sessionId: string, exerciseId: string): Promise<Exercise> => {
		const response = await axiosInstance.get<Exercise>(`/sessions/${sessionId}/exercises/${exerciseId}`);
		return response.data;
	},

	createExercise: async (sessionId: string, exercise: Partial<Exercise>): Promise<Exercise> => {
		const response = await axiosInstance.post<Exercise>(`/sessions/${sessionId}/exercises`, exercise);
		return response.data;
	},

	updateExercise: async (sessionId: string, exerciseId: string, exercise: Partial<Exercise>): Promise<Exercise> => {
		const response = await axiosInstance.put<Exercise>(`/sessions/${sessionId}/exercises/${exerciseId}`, exercise);
		return response.data;
	},

	deleteExercise: async (sessionId: string, exerciseId: string): Promise<void> => {
		await axiosInstance.delete(`/sessions/${sessionId}/exercises/${exerciseId}`);
	},

	addWorkoutSet: async (sessionId: string, exerciseId: string, workoutSet: Partial<WorkoutSet>): Promise<Exercise> => {
		const response = await axiosInstance.post<Exercise>(`/sessions/${sessionId}/exercises/${exerciseId}/sets`, workoutSet);
		return response.data;
	},

	updateWorkoutSet: async (sessionId: string, exerciseId: string, setId: string, workoutSet: Partial<WorkoutSet>): Promise<Exercise> => {
		const response = await axiosInstance.put<Exercise>(`/sessions/${sessionId}/exercises/${exerciseId}/sets/${setId}`, workoutSet);
		return response.data;
	},

	deleteWorkoutSet: async (sessionId: string, exerciseId: string, setId: string): Promise<Exercise> => {
		const response = await axiosInstance.delete<Exercise>(`/sessions/${sessionId}/exercises/${exerciseId}/sets/${setId}`);
		return response.data;
	},
};
