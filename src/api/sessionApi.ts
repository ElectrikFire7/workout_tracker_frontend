import axiosInstance from './axiosConfig';
import { CreateSession, Session } from '../types';

export const sessionApi = {
	getAllSessions: async (): Promise<Session[]> => {
		const response = await axiosInstance.get<Session[]>('/sessions/list');
		return response.data;
	},

	getSessionById: async (id: string): Promise<Session> => {
		const response = await axiosInstance.get<Session>(`/sessions/${id}`);
		return response.data;
	},

	createSession: async (session: Partial<CreateSession>): Promise<Session> => {
		const response = await axiosInstance.post<Session>('/sessions', session);
		return response.data;
	},

	updateSession: async (id: string, session: Partial<Session>): Promise<Session> => {
		const response = await axiosInstance.patch<Session>(`/sessions/update/${id}`, session);
		return response.data;
	},

	deleteSession: async (id: string): Promise<void> => {
		await axiosInstance.delete(`/sessions/delete/${id}`);
	},
};
