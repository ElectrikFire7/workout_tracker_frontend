import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Exercise } from '../../types';

interface ExerciseState {
	currentExercise: Exercise | null;
	loading: boolean;
	error: string | null;
}

const initialState: ExerciseState = {
	currentExercise: null,
	loading: false,
	error: null,
};

const exerciseSlice = createSlice({
	name: 'exercise',
	initialState,
	reducers: {
		setLoading: (state, action: PayloadAction<boolean>) => {
			state.loading = action.payload;
		},
		setError: (state, action: PayloadAction<string | null>) => {
			state.error = action.payload;
		},
		setCurrentExercise: (state, action: PayloadAction<Exercise | null>) => {
			state.currentExercise = action.payload;
			state.loading = false;
			state.error = null;
		},
	},
});

export const { setLoading, setError, setCurrentExercise } = exerciseSlice.actions;

export default exerciseSlice.reducer;
