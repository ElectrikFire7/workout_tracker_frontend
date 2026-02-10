import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Session } from '../../types';

interface SessionState {
	sessions: Session[];
	currentSession: Session | null;
	loading: boolean;
	error: string | null;
}

const initialState: SessionState = {
	sessions: [],
	currentSession: null,
	loading: false,
	error: null,
};

const sessionSlice = createSlice({
	name: 'session',
	initialState,
	reducers: {
		setLoading: (state, action: PayloadAction<boolean>) => {
			state.loading = action.payload;
		},
		setError: (state, action: PayloadAction<string | null>) => {
			state.error = action.payload;
		},
		setSessions: (state, action: PayloadAction<Session[]>) => {
			state.sessions = action.payload;
			state.loading = false;
			state.error = null;
		},
		setCurrentSession: (state, action: PayloadAction<Session | null>) => {
			state.currentSession = action.payload;
			state.loading = false;
			state.error = null;
		},
		addSession: (state, action: PayloadAction<Session>) => {
			state.sessions.unshift(action.payload);
		},
		updateSession: (state, action: PayloadAction<Session>) => {
			const index = state.sessions.findIndex((s) => s.id === action.payload.id);
			if (index !== -1) {
				state.sessions[index] = action.payload;
			}
			if (state.currentSession?.id === action.payload.id) {
				state.currentSession = action.payload;
			}
		},
		removeSession: (state, action: PayloadAction<string>) => {
			state.sessions = state.sessions.filter((s) => s.id !== action.payload);
			if (state.currentSession?.id === action.payload) {
				state.currentSession = null;
			}
		},
	},
});

export const { setLoading, setError, setSessions, setCurrentSession, addSession, updateSession, removeSession } = sessionSlice.actions;

export default sessionSlice.reducer;
